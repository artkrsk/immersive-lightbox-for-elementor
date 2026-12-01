// @vitest-environment happy-dom

import { buildGalleries } from '@ts/collector/buildGalleries'
import { resolveOpenRequest } from '@ts/collector/resolveOpenRequest'
import { DEFAULT_OPTIONS } from '@ts/constants'
import { elementorAdapter } from '@ts/elementor/elementorAdapter'
import { describe, expect, it } from 'vitest'

const galleryOpts = (patch: Partial<typeof DEFAULT_OPTIONS.gallery> = {}) => ({
  ...DEFAULT_OPTIONS.gallery,
  ...patch
})

function item(href: string, extra = ''): string {
  return `<a href="${href}" data-arts-lightbox ${extra}><img src="${href}-t.jpg" alt="" /></a>`
}

describe('buildGalleries', () => {
  it('builds one gallery per group id, DOM order preserved', () => {
    document.body.innerHTML = `
      <div data-arts-lightbox-group="a">${item('/a1.jpg')}${item('/a2.jpg')}</div>
      <div data-arts-lightbox-group="b">${item('/b1.jpg')}${item('/b2.jpg')}${item('/b3.jpg')}</div>
    `
    const galleries = buildGalleries(document, galleryOpts(), false, elementorAdapter)
    expect(galleries.length).toBe(2)
    expect(galleries[0]?.slides.length).toBe(2)
    expect(galleries[1]?.slides.length).toBe(3)
    expect(galleries[0]?.slides[0]?.src).toContain('/a1.jpg')
  })

  it('splits ungrouped candidates by their parent container', () => {
    document.body.innerHTML = `
      <div class="widget-one">${item('/w1a.jpg')}${item('/w1b.jpg')}</div>
      <div class="widget-two">${item('/w2a.jpg')}</div>
    `
    const galleries = buildGalleries(document, galleryOpts(), false, elementorAdapter)
    expect(galleries.length).toBe(2)
    expect(galleries[0]?.slides.length).toBe(2)
    expect(galleries[1]?.slides.length).toBe(1)
  })

  it('unites everything into one gallery in DOM order when uniteAll is on', () => {
    document.body.innerHTML = `
      <div data-arts-lightbox-group="a">${item('/a1.jpg')}${item('/a2.jpg')}</div>
      <div>${item('/u1.jpg')}</div>
      <div data-arts-lightbox-group="b">${item('/b1.jpg')}${item('/b2.jpg')}</div>
    `
    const galleries = buildGalleries(
      document,
      galleryOpts({ uniteAll: true }),
      false,
      elementorAdapter
    )
    expect(galleries.length).toBe(1)
    expect(galleries[0]?.slides.map((s) => s.src)).toEqual([
      '/a1.jpg',
      '/a2.jpg',
      '/u1.jpg',
      '/b1.jpg',
      '/b2.jpg'
    ])
  })

  it('unites standalone image widgets, each its own bucket, into one gallery', () => {
    // The reported page: two single-image widgets, no group attributes. Apart
    // they are two one-slide galleries with nothing to navigate.
    document.body.innerHTML = `
      <div class="widget-one">${item('/one.jpg')}</div>
      <div class="widget-two">${item('/two.jpg')}</div>
    `
    expect(buildGalleries(document, galleryOpts(), false, elementorAdapter).length).toBe(2)

    const united = buildGalleries(
      document,
      galleryOpts({ uniteAll: true }),
      false,
      elementorAdapter
    )
    expect(united.length).toBe(1)
    expect(united[0]?.slides.length).toBe(2)
  })

  it('collapses clones to one slide but remembers every DOM instance', () => {
    document.body.innerHTML = `
      <div class="list">
        ${item('/same.jpg')}${item('/other.jpg')}${item('/same.jpg')}${item('/same.jpg')}
      </div>
    `
    const galleries = buildGalleries(document, galleryOpts(), false, elementorAdapter)
    const gallery = galleries[0]
    expect(gallery?.slides.length).toBe(2)
    const key = gallery?.slides[0]?.key ?? ''
    expect(gallery?.elementsByKey.get(key)?.length).toBe(3)
  })

  it('dedupes by explicit data-id even across different URLs', () => {
    document.body.innerHTML = `
      <div class="list">
        ${item('/one.jpg', 'data-arts-lightbox-id="same-slide"')}
        ${item('/two.jpg', 'data-arts-lightbox-id="same-slide"')}
      </div>
    `
    const galleries = buildGalleries(document, galleryOpts(), false, elementorAdapter)
    expect(galleries[0]?.slides.length).toBe(1)
    expect(galleries[0]?.elementsByKey.get('same-slide')?.length).toBe(2)
  })

  it('keeps a looped slider in its authored order, not rotated by its clones', () => {
    // Swiper's loopCreate() prepends the last slide before the first and
    // appends the first after the last. First-occurrence-wins ordering would
    // open this gallery as [c, a, b].
    document.body.innerHTML = `
      <div class="swiper-wrapper">
        <div class="swiper-slide swiper-slide-duplicate">${item('/c.jpg')}</div>
        <div class="swiper-slide">${item('/a.jpg')}</div>
        <div class="swiper-slide">${item('/b.jpg')}</div>
        <div class="swiper-slide">${item('/c.jpg')}</div>
        <div class="swiper-slide swiper-slide-duplicate">${item('/a.jpg')}</div>
      </div>
    `
    const gallery = buildGalleries(
      document,
      galleryOpts({ uniteAll: true }),
      false,
      elementorAdapter
    )[0]
    expect(gallery?.slides.map((s) => s.src)).toEqual(['/a.jpg', '/b.jpg', '/c.jpg'])
    const firstKey = gallery?.slides[0]?.key ?? ''
    expect(gallery?.elementsByKey.get(firstKey)?.length).toBe(2)
  })

  it('honours data-arts-lightbox-clone for hand-rolled infinite lists', () => {
    document.body.innerHTML = `
      <div class="list">
        ${item('/b.jpg', 'data-arts-lightbox-clone')}
        ${item('/a.jpg')}
        ${item('/b.jpg')}
      </div>
    `
    const gallery = buildGalleries(document, galleryOpts(), false, elementorAdapter)[0]
    expect(gallery?.slides.map((s) => s.src)).toEqual(['/a.jpg', '/b.jpg'])
  })

  it('still builds slides when every instance is a clone', () => {
    document.body.innerHTML = `
      <div class="list">
        <div class="swiper-slide swiper-slide-duplicate">${item('/a.jpg')}</div>
        <div class="swiper-slide swiper-slide-duplicate">${item('/b.jpg')}</div>
      </div>
    `
    const galleries = buildGalleries(
      document,
      galleryOpts({ uniteAll: true }),
      false,
      elementorAdapter
    )
    expect(galleries[0]?.slides.map((s) => s.src)).toEqual(['/a.jpg', '/b.jpg'])
  })
})

describe('resolveOpenRequest', () => {
  it('resolves a clicked clone to the canonical slide with the clone as source', () => {
    document.body.innerHTML = `
      <div class="list">
        ${item('/same.jpg')}${item('/other.jpg')}${item('/same.jpg')}
      </div>
    `
    const galleries = buildGalleries(document, galleryOpts(), false, elementorAdapter)
    const anchors = [...document.querySelectorAll<HTMLElement>('a')]
    const secondClone = anchors[2]
    if (!secondClone) {
      throw new Error('fixture broken')
    }
    const req = resolveOpenRequest(secondClone, galleries)
    expect(req?.index).toBe(0)
    expect(req?.sourceElement).toBe(secondClone)
    expect(req?.gallery).toBe(galleries[0])
  })

  it('returns null for elements outside any gallery', () => {
    document.body.innerHTML = `<div class="list">${item('/a.jpg')}</div>`
    const galleries = buildGalleries(document, galleryOpts(), false, elementorAdapter)
    const stranger = document.createElement('a')
    expect(resolveOpenRequest(stranger, galleries)).toBeNull()
  })
})

describe('WooCommerce gallery roots', () => {
  it('groups each marked product separately and includes native videos', () => {
    document.body.innerHTML = `
      <div class="woocommerce-product-gallery arts-lightbox-wc-gallery">
        <div class="woocommerce-product-gallery__image"><a href="/one.jpg"><img alt="One"></a></div>
        <div class="woocommerce-product-gallery__image woocommerce-product-gallery__video">
          <a href="/clip.mp4"><video aria-label="Clip"></video></a>
        </div>
      </div>
      <div class="woocommerce-product-gallery arts-lightbox-wc-gallery">
        <div class="woocommerce-product-gallery__image"><a href="/two.jpg"><img alt="Two"></a></div>
      </div>
    `
    const galleries = buildGalleries(document, galleryOpts(), false, elementorAdapter)
    expect(galleries).toHaveLength(2)
    expect(galleries[0]?.slides.map((slide) => slide.src)).toEqual(['/one.jpg', '/clip.mp4'])
    expect(galleries[0]?.slides[1]?.type).toBe('video')
    expect(galleries[1]?.slides.map((slide) => slide.src)).toEqual(['/two.jpg'])
  })

  it('keeps an authored group above the WooCommerce root bucket', () => {
    document.body.innerHTML = `
      <div class="woocommerce-product-gallery arts-lightbox-wc-gallery">
        <div class="woocommerce-product-gallery__image">
          <a href="/one.jpg" data-arts-lightbox-group="custom"><img></a>
        </div>
        <div class="woocommerce-product-gallery__image">
          <a href="/two.jpg" data-arts-lightbox-group="custom"><img></a>
        </div>
      </div>
    `
    const galleries = buildGalleries(document, galleryOpts(), false, elementorAdapter)
    expect(galleries).toHaveLength(1)
    expect(galleries[0]?.id).toBe('custom')
  })
})

describe('without an adapter', () => {
  it('buckets by parent and ignores host group ids', () => {
    document.body.innerHTML = `
      <div class="arts-lightbox-wc-gallery">
        <div>${item('/one.jpg', 'data-elementor-lightbox-slideshow="w1"')}</div>
        <div>${item('/two.jpg', 'data-elementor-lightbox-slideshow="w1"')}</div>
      </div>
    `
    const galleries = buildGalleries(document, galleryOpts())
    expect(galleries.map((gallery) => gallery.slides.map((slide) => slide.src))).toEqual([
      ['/one.jpg'],
      ['/two.jpg']
    ])
  })
})
