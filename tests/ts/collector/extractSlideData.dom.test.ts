// @vitest-environment happy-dom

import { extractSlideData } from '@ts/collector/extractSlideData'
import { elementorAdapter } from '@ts/elementor/elementorAdapter'
import { describe, expect, it, vi } from 'vitest'

function anchor(html: string): HTMLElement {
  document.body.innerHTML = html
  const el = document.querySelector('a')
  if (!el) {
    throw new Error('fixture has no anchor')
  }
  return el
}

function decodedVideo(el: HTMLElement): HTMLVideoElement {
  const video = el.querySelector('video')
  if (!video) {
    throw new Error('fixture has no video')
  }
  Object.defineProperties(video, {
    readyState: { value: 4 },
    videoWidth: { value: 1280 },
    videoHeight: { value: 720 }
  })
  return video
}

describe('extractSlideData', () => {
  it('extracts an image slide from anchor + thumb', () => {
    const el = anchor(`
      <a href="https://example.com/full.jpg" data-arts-lightbox
         data-arts-lightbox-width="2400" data-arts-lightbox-height="1600">
        <img src="https://example.com/thumb.jpg" width="600" height="400" alt="A photo" />
      </a>
    `)
    const data = extractSlideData(el, elementorAdapter)
    expect(data.type).toBe('image')
    expect(data.src).toBe('https://example.com/full.jpg')
    expect(data.width).toBe(2400)
    expect(data.height).toBe(1600)
    expect(data.msrc).toBe('https://example.com/thumb.jpg')
    expect(data.caption).toBe('A photo')
  })

  it('takes an authored thumbnail over the contained media', () => {
    const text = anchor(`
      <a href="https://example.com/full.jpg" data-arts-lightbox
         data-arts-lightbox-thumb="https://example.com/thumb-medium.jpg">Open</a>
    `)
    expect(extractSlideData(text, elementorAdapter).msrc).toBe(
      'https://example.com/thumb-medium.jpg'
    )

    const wrapped = anchor(`
      <a href="https://example.com/full.jpg" data-arts-lightbox
         data-arts-lightbox-thumb="https://example.com/authored.jpg">
        <img src="https://example.com/inline.jpg" width="600" height="400" alt="" />
      </a>
    `)
    expect(extractSlideData(wrapped, elementorAdapter).msrc).toBe(
      'https://example.com/authored.jpg'
    )
  })

  it('leaves a poster-less wrapped video without a thumbnail when no frame is decoded', () => {
    const el = anchor(`
      <a href="https://example.com/clip.mp4" data-arts-lightbox>
        <video src="https://example.com/clip.mp4" width="1920" height="1080" muted></video>
      </a>
    `)
    expect(extractSlideData(el, elementorAdapter).msrc).toBeUndefined()
  })

  it('uses a decoded poster-less video frame as its thumbnail', () => {
    const el = anchor(`
      <a href="https://example.com/clip.mp4" data-arts-lightbox>
        <video src="https://example.com/clip.mp4" width="1920" height="1080" muted></video>
      </a>
    `)
    const video = decodedVideo(el)
    const drawImage = vi.fn()
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
      drawImage
    } as unknown as CanvasRenderingContext2D)
    vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue(
      'data:image/jpeg;base64,frame'
    )

    expect(extractSlideData(el, elementorAdapter).msrc).toBe('data:image/jpeg;base64,frame')
    expect(drawImage).toHaveBeenCalledWith(video, 0, 0, 320, 180)
  })

  it('keeps the play glyph path when canvas capture is blocked', () => {
    const el = anchor(`
      <a href="https://example.com/clip.mp4" data-arts-lightbox>
        <video src="https://example.com/clip.mp4" width="1920" height="1080" muted></video>
      </a>
    `)
    decodedVideo(el)
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
      drawImage: vi.fn()
    } as unknown as CanvasRenderingContext2D)
    vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockImplementation(() => {
      throw new DOMException('Tainted canvas')
    })

    expect(extractSlideData(el, elementorAdapter).msrc).toBeUndefined()
  })

  it('falls back to img dimension attributes when data attrs are absent', () => {
    const el = anchor(`
      <a href="https://example.com/full.jpg" data-arts-lightbox>
        <img src="t.jpg" width="600" height="400" alt="" />
      </a>
    `)
    const data = extractSlideData(el, elementorAdapter)
    expect(data.width).toBe(600)
    expect(data.height).toBe(400)
  })

  it('a video-marker anchor becomes a video slide, its poster href the placeholder', () => {
    const el = anchor(`
      <a
        href="https://example.com/poster.jpg"
        data-elementor-open-lightbox="yes"
        data-elementor-lightbox-video="https://www.youtube.com/embed/aqz-KE-bpKQ"
      >watch</a>
    `)
    const data = extractSlideData(el, elementorAdapter)
    expect(data.type).toBe('video')
    expect(data.src).toBe('https://www.youtube.com/embed/aqz-KE-bpKQ')
    expect(data.videoEmbed).toBe('youtube')
    expect(data.msrc).toBe('https://example.com/poster.jpg')
  })

  it('keeps Elementor’s title and description as two fields, like native', () => {
    const both = anchor(`
      <a href="https://example.com/a.jpg" data-elementor-open-lightbox="yes"
        data-elementor-lightbox-title="The title"
        data-elementor-lightbox-description="The description">
        <img src="t.jpg" alt="" />
      </a>
    `)
    const data = extractSlideData(both, elementorAdapter)
    expect(data.caption).toBe('The title')
    expect(data.description).toBe('The description')

    // A description never stands in for a missing title: native shows it on
    // its own line below an empty one, and so do we. The title tiers carry
    // on to the alt as before.
    const described = anchor(`
      <a href="https://example.com/a.jpg" data-elementor-open-lightbox="yes"
        data-elementor-lightbox-description="Only a description">
        <img src="t.jpg" alt="From alt" />
      </a>
    `)
    const only = extractSlideData(described, elementorAdapter)
    expect(only.caption).toBe('From alt')
    expect(only.description).toBe('Only a description')
  })

  it('lets our description attribute outrank Elementor’s, with no DOM fallback', () => {
    const ours = anchor(`
      <a href="https://example.com/a.jpg" data-arts-lightbox
        data-arts-lightbox-description="Ours"
        data-elementor-lightbox-description="Theirs">
        <img src="t.jpg" alt="" />
      </a>
    `)
    expect(extractSlideData(ours, elementorAdapter).description).toBe('Ours')

    const bare = anchor(`
      <figure>
        <a href="https://example.com/a.jpg" data-arts-lightbox><img src="t.jpg" alt="Alt" /></a>
        <figcaption>A figcaption</figcaption>
      </figure>
    `)
    expect(extractSlideData(bare, elementorAdapter).description).toBeUndefined()
  })

  it('marks a dimension-less image slide for the natural upgrade', () => {
    // Pro Media Carousel image slides are background-image DIVS — no inner
    // img, nothing to read dims from; SVG attachments without WP meta render
    // the same way. Without the flag, pswp gets undefined dims and stretches.
    const el = anchor(`
      <a href="https://example.com/full.png" data-elementor-open-lightbox="yes">
        <div style="background-image: url('https://example.com/full.png')"></div>
      </a>
    `)
    const data = extractSlideData(el, elementorAdapter)
    expect(data.type).toBe('image')
    expect(data.width).toBeUndefined()
    expect(data.dimsGuessed).toBe(true)
  })

  it('reads Elementor’s stamped title after our attribute, before figcaption', () => {
    const stamped = anchor(`
      <figure>
        <a href="https://example.com/a.jpg" data-elementor-open-lightbox="yes"
          data-elementor-lightbox-title="From Elementor">
          <img src="t.jpg" alt="From alt" />
        </a>
        <figcaption>From figcaption</figcaption>
      </figure>
    `)
    expect(extractSlideData(stamped, elementorAdapter).caption).toBe('From Elementor')

    const ours = anchor(`
      <a href="https://example.com/a.jpg" data-arts-lightbox data-arts-lightbox-caption="Ours"
        data-elementor-lightbox-title="From Elementor">
        <img src="t.jpg" alt="" />
      </a>
    `)
    expect(extractSlideData(ours, elementorAdapter).caption).toBe('Ours')
  })

  it('prefers the caption attribute, then figcaption, then alt', () => {
    const attr = anchor(`
      <figure>
        <a href="https://example.com/a.jpg" data-arts-lightbox data-arts-lightbox-caption="From attr">
          <img src="t.jpg" alt="From alt" />
        </a>
        <figcaption>From figcaption</figcaption>
      </figure>
    `)
    expect(extractSlideData(attr, elementorAdapter).caption).toBe('From attr')

    const fig = anchor(`
      <figure>
        <a href="https://example.com/a.jpg" data-arts-lightbox>
          <img src="t.jpg" alt="From alt" />
        </a>
        <figcaption>From figcaption</figcaption>
      </figure>
    `)
    expect(extractSlideData(fig, elementorAdapter).caption).toBe('From figcaption')

    const alt = anchor(`
      <a href="https://example.com/a.jpg" data-arts-lightbox>
        <img src="t.jpg" alt="From alt" />
      </a>
    `)
    expect(extractSlideData(alt, elementorAdapter).caption).toBe('From alt')
  })

  it('derives the canonical key from data-id, else the normalized URL', () => {
    const explicit = anchor(`
      <a href="https://example.com/a.jpg" data-arts-lightbox data-arts-lightbox-id="my-slide">
        <img src="t.jpg" alt="" />
      </a>
    `)
    expect(extractSlideData(explicit, elementorAdapter).key).toBe('my-slide')

    const normalized = anchor(`
      <a href="https://example.com/a.jpg?utm_source=x&w=1200#section" data-arts-lightbox>
        <img src="t.jpg" alt="" />
      </a>
    `)
    expect(extractSlideData(normalized, elementorAdapter).key).toBe(
      'https://example.com/a.jpg?w=1200'
    )
  })

  it('extracts video slides with provider info', () => {
    const yt = anchor(`
      <a href="https://youtu.be/dQw4w9WgXcQ" data-arts-lightbox>
        <img src="t.jpg" alt="" />
      </a>
    `)
    const data = extractSlideData(yt, elementorAdapter)
    expect(data.type).toBe('video')
    expect(data.videoEmbed).toBe('youtube')
    expect(data.videoSrc).toBe('https://youtu.be/dQw4w9WgXcQ')
  })

  it('borrows a wrapped <video> for dims and poster, but never for the source', () => {
    // The widget shape: an anchor to the file, wrapping the page's own
    // player. href is the source; the element only supplies the thumbnail.
    document.body.innerHTML = `
      <a href="https://example.com/bg.mp4" data-arts-lightbox>
        <video src="https://example.com/inline.mp4" width="2528" height="1696"
               poster="https://example.com/poster.jpg" autoplay muted loop playsinline></video>
      </a>
    `
    const el = document.querySelector('a[data-arts-lightbox]') as HTMLElement
    const data = extractSlideData(el, elementorAdapter)
    expect(data.type).toBe('video')
    expect(data.src).toContain('/bg.mp4')
    expect(data.width).toBe(2528)
    expect(data.height).toBe(1696)
    expect(data.msrc).toContain('/poster.jpg')
  })

  it('never sizes a video slide from the image that triggered it', () => {
    // A Vimeo link hung on a portrait photo: the photo is the poster, and its
    // aspect says nothing about the player. Taking it left the embed in a
    // portrait box, letterboxing itself inside black bars.
    const el = anchor(`
      <a href="https://vimeo.com/177110108" data-arts-lightbox>
        <img src="pi-01-01.jpg" width="1400" height="1648" alt="" />
      </a>
    `)
    const data = extractSlideData(el, elementorAdapter)

    expect(data.type).toBe('video')
    expect(data.width).toBeUndefined()
    expect(data.height).toBeUndefined()
    // The poster is still the author's own image — only the box is refused.
    expect(data.msrc).toContain('pi-01-01.jpg')
  })

  it('still takes dims a video slide states outright', () => {
    const el = anchor(`
      <a href="https://vimeo.com/177110108" data-arts-lightbox
         data-arts-lightbox-width="1080" data-arts-lightbox-height="1920">
        <img src="t.jpg" width="1400" height="1648" alt="" />
      </a>
    `)
    const data = extractSlideData(el, elementorAdapter)

    expect(data.width).toBe(1080)
    expect(data.height).toBe(1920)
  })

  it('carries the Vimeo private hash and YouTube start into slide data', () => {
    const vimeo = anchor(`
      <a href="https://vimeo.com/617673871/701316cc64" data-arts-lightbox>
        <img src="t.jpg" alt="" />
      </a>
    `)
    expect(extractSlideData(vimeo, elementorAdapter).videoHash).toBe('701316cc64')

    const yt = anchor(`
      <a href="https://youtu.be/dQw4w9WgXcQ?t=90" data-arts-lightbox>
        <img src="t.jpg" alt="" />
      </a>
    `)
    expect(extractSlideData(yt, elementorAdapter).videoStart).toBe(90)
  })

  it('resolves html slide content from the referenced selector', () => {
    document.body.innerHTML = `
      <template id="tpl"><p>Hello</p></template>
      <div id="content-src"><p>Inline content</p></div>
    `
    const el = document.createElement('a')
    el.setAttribute('href', '#')
    el.setAttribute('data-arts-lightbox', '')
    el.setAttribute('data-arts-lightbox-type', 'html')
    el.setAttribute('data-arts-lightbox-html', '#content-src')
    document.body.appendChild(el)
    const data = extractSlideData(el, elementorAdapter)
    expect(data.type).toBe('html')
    expect(data.html).toContain('Inline content')
  })

  it('derives a thumbnail for a hosted video that carries no image', () => {
    const el = document.createElement('a')
    el.setAttribute('href', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ')
    el.setAttribute('data-arts-lightbox', '')

    // A bare link to YouTube has nothing to borrow — without this it renders
    // as an index number in the thumbnail strip.
    expect(extractSlideData(el, elementorAdapter).msrc).toBe(
      'https://i.ytimg.com/vi/dQw4w9WgXcQ/mqdefault.jpg'
    )
  })

  it('never overrides a thumbnail the author supplied', () => {
    const el = document.createElement('a')
    el.setAttribute('href', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ')
    el.setAttribute('data-arts-lightbox', '')
    const img = document.createElement('img')
    img.setAttribute('src', '/mine.jpg')
    el.appendChild(img)

    // currentSrc resolves to an absolute URL, so match the tail.
    expect(extractSlideData(el, elementorAdapter).msrc).toMatch(/\/mine\.jpg$/)
    expect(extractSlideData(el, elementorAdapter).msrc).not.toContain('ytimg')
  })

  // Vimeo's poster is not derivable, so extraction stays synchronous and hands
  // the strip the id and hash to go asking with.
  it('carries a Vimeo id and hash instead of a thumbnail', () => {
    const el = document.createElement('a')
    el.setAttribute('href', 'https://vimeo.com/123456789/abc1234567')
    el.setAttribute('data-arts-lightbox', '')
    const data = extractSlideData(el, elementorAdapter)

    expect(data.msrc).toBeUndefined()
    expect(data.videoEmbed).toBe('vimeo')
    expect(data.videoId).toBe('123456789')
    expect(data.videoHash).toBe('abc1234567')
  })
})

describe('WooCommerce live media data', () => {
  it('reads the current variation URL and caption instead of stale attachment text', () => {
    document.body.innerHTML = `
      <div class="woocommerce-product-gallery arts-lightbox-wc-gallery">
        <div class="woocommerce-product-gallery__image">
          <a href="/base.jpg"><img data-caption="&lt;em&gt;Base&lt;/em&gt;" alt="Base alt"></a>
        </div>
      </div>
    `
    const el = document.querySelector('a') as HTMLAnchorElement
    const img = el.querySelector('img') as HTMLImageElement
    expect(extractSlideData(el, elementorAdapter).caption).toBe('Base')

    el.href = '/variation.jpg'
    img.setAttribute('data-caption', '<strong>Variation</strong> &amp; detail')
    img.alt = 'Variation alt'
    const updated = extractSlideData(el, elementorAdapter)
    expect(updated.src).toBe('/variation.jpg')
    expect(updated.caption).toBe('Variation & detail')

    el.setAttribute('data-arts-lightbox-caption', 'Authored')
    expect(extractSlideData(el, elementorAdapter).caption).toBe('Authored')
  })

  it('uses WooCommerce video metadata even for an extensionless URL', () => {
    document.body.innerHTML = `
      <div class="woocommerce-product-gallery arts-lightbox-wc-gallery">
        <div class="woocommerce-product-gallery__image woocommerce-product-gallery__video">
          <a href="/stream?file=7">
            <video poster="/poster.jpg" data-caption="<em>Behind the scenes</em>"
              aria-label="Video label"></video>
          </a>
        </div>
      </div>
    `
    const el = document.querySelector('a') as HTMLAnchorElement
    const video = el.querySelector('video') as HTMLVideoElement
    const data = extractSlideData(el, elementorAdapter)
    expect(data.type).toBe('video')
    expect(data.caption).toBe('Behind the scenes')
    expect(data.msrc).toMatch(/\/poster\.jpg$/)

    video.removeAttribute('data-caption')
    expect(extractSlideData(el, elementorAdapter).caption).toBe('Video label')
  })
})

describe('without an adapter', () => {
  it('reads only our own vocabulary, whatever else a trigger carries', () => {
    document.body.innerHTML = `
      <div class="arts-lightbox-wc-gallery">
        <div class="woocommerce-product-gallery__image">
          <a href="/stream?file=7" data-arts-lightbox
            data-elementor-lightbox-title="Elementor title"
            data-elementor-lightbox-description="Elementor description"
            data-elementor-lightbox-video="https://www.youtube.com/watch?v=dQw4w9WgXcQ">
            <video data-caption="Woo caption" aria-label="Label"></video>
          </a>
        </div>
      </div>
    `
    const data = extractSlideData(document.querySelector('a') as HTMLElement)
    expect(data.src).toBe('/stream?file=7')
    expect(data.type).toBe('image')
    expect(data.caption).toBe('Label')
    expect(data.description).toBeUndefined()
  })
})
