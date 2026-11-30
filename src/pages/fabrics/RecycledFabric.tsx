import FabricCategoryPage from '@/components/FabricCategoryPage';
import recStack from '@/assets/recycled-stack.jpg';
import recGold from '@/assets/recycled-gold-drape.jpg';
import recBlack from '@/assets/recycled-black-weave.jpg';
import recBlue from '@/assets/recycled-blue-rib.jpg';

const RecycledFabric = () => (
  <FabricCategoryPage
    slug="recycled"
    productName="Recycled Fabric"
    title="Recycled Fabric — GRS Certified Recycled Cotton & Recycled Polyester Blends"
    metaTitle="Recycled Fabric Manufacturer & Exporter India | JNC Fabrics"
    metaDescription="Woven recycled cotton and recycled polyester blend fabric from India for garments and home. GRS certified fabric available. Small quantities to bulk."
    keywords="recycled fabric manufacturer India GRS certified, recycled cotton fabric India, recycled polyester blend fabric exporter"
    intro="Janki Nath & Co. makes woven fabric with recycled cotton and recycled polyester blend yarns, to your requirement. GRS (Global Recycled Standard) certified fabric is available, depending on the quality. GRS verifies the recycled content in the fabric and confirms responsible social, environmental and chemical practices in the supply chain, and is requested by many sustainability-focused brands and retailers."
    images={[
      { src: recStack, alt: 'Stacked plain woven fabrics in neutral tones' },
      { src: recGold, alt: 'Woven fabric in gold with soft drape' },
      { src: recBlack, alt: 'Close-up of a black textured woven fabric' },
      { src: recBlue, alt: 'Blue ribbed woven fabric' },
    ]}
    quickFacts={[
      'Bulk orders start at 1,500 m per quality',
      'Sampling and custom development from 150 m, depending on the quality',
      'Widths 48 to 120 inches, wider on order, ex Delhi',
      'Lead time confirmed per quality and quantity at the time of enquiry',
    ]}
    sections={[
      {
        heading: 'Recycled Fabric from Janki Nath & Co.',
        paragraphs: [
          'We offer woven constructions using recycled cotton yarn and recycled polyester blend yarn. These can be used in garment fabrics and home furnishing fabrics, depending on the construction.',
        ],
        bullets: [
          { label: 'Fibres', value: 'Recycled cotton · Recycled polyester blended with cotton or viscose' },
          { label: 'Certification', value: 'GRS certified fabric available, with transaction certificates per shipment' },
          { label: 'Applications', value: 'Casualwear · Workwear · Home textiles · Upholstery and furnishing' },
        ],
      },
      {
        heading: 'Recycled Cotton',
        paragraphs: [
          'Made from pre-consumer or post-consumer cotton waste, and available in yarn-dyed and plain weave constructions. The handle is slightly more textured than virgin cotton. Suitable for casualwear, workwear and home textiles where recycled content is the primary requirement.',
        ],
      },
      {
        heading: 'Recycled Polyester Blends',
        paragraphs: [
          'Recycled polyester blended with cotton or viscose, used in heavier constructions for upholstery and furnishing applications where durability is required alongside recycled content credentials.',
        ],
      },
      {
        heading: 'Recycled Content and Handle',
        paragraphs: [
          'Recycled yarns can behave a little differently from virgin yarns, with more natural variation, so we recommend a strike-off sample before bulk to confirm handle, colour and performance for your end use. Constructions can be matched to the weight and finish you need, and we will advise where recycled content works best.',
        ],
      },
      {
        heading: 'What GRS Means for Your Claims',
        paragraphs: [
          'GRS verifies the recycled content of a product and tracks it through the supply chain, so your brand has documentation behind a recycled-content claim. What you can claim on the finished product depends on the recycled content percentage of the construction, so tell us the claim you need and we will confirm which construction fits.',
        ],
      },
      {
        heading: 'Certification',
        paragraphs: [
          'GRS certified fabric is available, depending on the quality. Transaction certificates are available per shipment. Recycled content percentage is confirmed per construction and is available on request.',
        ],
      },
      {
        heading: 'What We Offer',
        paragraphs: [
          'From small quantities to bulk: bulk orders start at 1,500 m per quality, with sampling and custom development from 150 m depending on the quality. Full GRS documentation and transaction certificates are provided. Lead time is confirmed per quality and quantity at the time of enquiry.',
        ],
      },
      {
        heading: 'FAQ: Recycled Fabric and GRS',
        paragraphs: [
          'What is GRS certified fabric? The Global Recycled Standard (GRS) verifies the recycled content of a product and the chain of custody, and adds environmental and social requirements for the certified units. It lets a brand support a recycled-content claim with documents.',
          'How is recycled content confirmed? Recycled content is confirmed per construction, and documents are available for certified orders. Ask us for the construction you need and we will confirm what can be certified.',
        ],
        links: [{ label: 'GOTS vs OCS vs GRS vs OEKO-TEX: which certification do you need?', to: '/blog/gots-ocs-grs-oeko-tex-certification-comparison' }],
      },
      {
        heading: 'Enquire',
        links: [{ label: 'Enquire about GRS certified recycled fabric: wa.me/919891542727', to: 'https://wa.me/919891542727' }],
      },
    ]}
    faq={[
      { q: 'What is the minimum order for recycled fabric?', a: 'Bulk orders start at 1,500 m per quality. Sampling and custom development start from 150 m. Both depend on the quality.' },
      { q: 'How long does it take?', a: 'It depends on the quality, construction and quantity. Send us your requirement and we confirm on enquiry.' },
    ]}
  />
);
export default RecycledFabric;
