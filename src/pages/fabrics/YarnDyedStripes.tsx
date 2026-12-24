import FabricCategoryPage from '@/components/FabricCategoryPage';
import ydStripeA from '@/assets/yarn-dyed-stripes-yellow-white.jpg';
import ydStripeB from '@/assets/yarn-dyed-stripes-blue-brown.jpg';
import ydStripePink from '@/assets/yarn-dyed-stripes-pink-white.jpg';
import ydStripeBW from '@/assets/yarn-dyed-stripes-black-white.jpg';
import ydStripeBlue from '@/assets/yarn-dyed-stripes-blue-red-pin.jpg';
import ydStripeCurtain from '@/assets/yarn-dyed-stripes-curtain-blue-beige.jpg';

const YarnDyedStripes = () => (
  <FabricCategoryPage
    slug="yarn-dyed-stripes"
    productName="Yarn-Dyed Stripe Fabric"
    title="Yarn-Dyed Stripe Fabric — Shirting to Home"
    metaTitle="Stripe Fabric Manufacturer India | Yarn-Dyed Stripes | JNC"
    metaDescription="Yarn-dyed stripe fabric manufacturer in India: shirting, pin and bold stripes, in any construction and weight, for garments and home. Mill-direct export."
    keywords="stripe fabric manufacturer India, yarn dyed stripes, shirting stripe fabric, striped fabric exporter"
    intro="A stripe is a pattern of lines running in one direction. In yarn-dyed fabric the stripes are woven from dyed yarn, so the pattern is part of the cloth and holds its colour. Janki Nath & Co. develops yarn-dyed stripes to your requirement."
    quickFacts={[
      'Bulk orders start at 1,500 m per quality',
      'Sampling and custom development from 150 m, depending on the quality',
      'Widths 48 to 120 inches, wider on order, ex Delhi',
      'Lead time confirmed per quality and quantity at the time of enquiry',
    ]}
    images={[
      { src: ydStripeA, alt: 'Yarn-dyed woven stripe fabric in yellow and white' },
      { src: ydStripeB, alt: 'Yarn-dyed woven stripe fabric in blue, white and brown' },
      { src: ydStripePink, alt: 'Pink and white striped woven fabric' },
      { src: ydStripeBW, alt: 'Black and white striped woven fabric with folds' },
      { src: ydStripeBlue, alt: 'Blue woven stripe fabric with fine red lines' },
      { src: ydStripeCurtain, alt: 'Blue and beige striped fabric hanging as a curtain' },
    ]}
    sections={[
      {
        heading: 'Stripes We Develop',
        paragraphs: [
          'We develop stripes to your requirement: stripe width, spacing, colours, construction and weight. Fine shirting stripes, pin stripes and bold stripes are possible in plain weave, twill and other constructions, in cotton, linen, viscose and blends.',
        ],
        bullets: [
          { label: 'Stripe types', value: 'Fine · Pin · Bold · Multi-colour' },
          { label: 'Constructions', value: 'Plain weave · Twill · Other constructions to your requirement' },
          { label: 'Compositions', value: 'Cotton · Linen · Cotton/Linen · Viscose · Blends' },
          { label: 'Weight', value: 'Any construction and any weight, developed to your requirement.' },
        ],
      },
      {
        heading: 'Stripes for Garments and Home',
        paragraphs: [
          'Shirts, blouses, dresses, trousers, beach and resort wear, table linen, cushion covers and curtains.',
        ],
      },
      {
        heading: 'Certified Yarn-Dyed Options',
        paragraphs: [
          'Certified yarn-dyed fabric is available: GOTS and OCS certified cotton and BCI cotton, with OEKO-TEX Standard 100 on request, depending on the quality. We confirm what applies to each quality.',
        ],
      },
      {
        heading: 'Stripes Manufacturer and Exporter from India',
        paragraphs: [
          'We are a mill-direct manufacturer and exporter, supplying brands, importers and garment manufacturers abroad. Fabric is exported with full documentation. We make as per your requirement: tell us the quality, construction, width and quantity and we confirm.',
        ],
        links: [{ label: 'Yarn-dyed fabric', to: '/fabrics/yarn-dyed' }, { label: 'Gingham', to: '/fabrics/yarn-dyed-gingham' }, { label: 'Checks', to: '/fabrics/yarn-dyed-checks' }, { label: 'Plaids and tartans', to: '/fabrics/yarn-dyed-plaid' }, { label: 'How our sampling works', to: '/sampling' }],
      },
    ]}
    faq={[
      { q: 'What is the minimum order for yarn-dyed stripes?', a: 'Bulk orders start at 1,500 m per quality. Sampling and custom development start from 150 m. Both depend on the quality.' },
      { q: 'How long does it take?', a: 'It depends on the quality, construction and quantity. Send us your requirement and we confirm on enquiry.' },
      { q: 'Can you develop my own stripe?', a: 'Yes. Send us the stripe widths, colours and a sample or artwork and we confirm what is possible.' },
      { q: 'Which constructions can you make?', a: 'Plain weave, twill and other constructions, developed to your requirement.' },
      { q: 'Which weights can you make?', a: 'Any construction and any weight, developed to your requirement.' },
    ]}
  />
);
export default YarnDyedStripes;
