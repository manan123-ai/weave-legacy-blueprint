import FabricCategoryPage from '@/components/FabricCategoryPage';
import ydGingham from '@/assets/organic-cotton-yarn-dyed-gingham.jpg';
import ydBlueCheck from '@/assets/organic-cotton-yarn-dyed-blue-check.jpg';
import ydGinghamNavy from '@/assets/yarn-dyed-gingham-navy-white.jpg';
import ydGinghamGreen from '@/assets/yarn-dyed-gingham-green-white.jpg';

const YarnDyedGingham = () => (
  <FabricCategoryPage
    slug="yarn-dyed-gingham"
    productName="Yarn-Dyed Gingham Fabric"
    title="Yarn-Dyed Gingham Fabric — Small and Large Checks"
    metaTitle="Gingham Fabric Manufacturer India | Yarn-Dyed | JNC"
    metaDescription="Yarn-dyed gingham fabric manufacturer in India: small and large checks, in any construction and weight, for garments and home furnishing. Mill-direct export."
    keywords="gingham fabric manufacturer India, yarn dyed gingham, gingham check fabric exporter"
    intro="Gingham is an even check made from yarn-dyed stripes of equal width crossing at right angles, usually one colour with white. Because the yarn is dyed before weaving, the pattern is woven into the cloth, not printed on it. Janki Nath & Co. develops yarn-dyed gingham to your requirement."
    quickFacts={[
      'Bulk orders start at 1,500 m per quality',
      'Sampling and custom development from 150 m, depending on the quality',
      'Widths 48 to 120 inches, wider on order, ex Delhi',
      'Lead time confirmed per quality and quantity at the time of enquiry',
    ]}
    images={[
      { src: ydGingham, alt: 'Yarn-dyed gingham check fabric' },
      { src: ydBlueCheck, alt: 'Yarn-dyed woven check fabric in blue and white' },
      { src: ydGinghamNavy, alt: 'Navy and white gingham check woven fabric, close-up' },
      { src: ydGinghamGreen, alt: 'Green and white gingham check woven fabric' },
    ]}
    sections={[
      {
        heading: 'Gingham We Develop',
        paragraphs: [
          'We develop gingham to your requirement: check size, colours, construction and weight. It can be woven in plain weave, twill and other constructions, in cotton, linen, viscose and blends. Small checks, large checks and checks in several colours are all possible.',
        ],
        bullets: [
          { label: 'Constructions', value: 'Plain weave · Twill · Other constructions to your requirement' },
          { label: 'Compositions', value: 'Cotton · Linen · Cotton/Linen · Viscose · Blends' },
          { label: 'Check size', value: 'Small to large, to your artwork' },
          { label: 'Weight', value: 'Any construction and any weight, developed to your requirement.' },
        ],
      },
      {
        heading: 'Gingham for Garments and Home',
        paragraphs: [
          'Shirts, dresses, blouses, children\'s wear, table linen, napkins, cushion covers and curtains. Garment-weight and home-furnishing-weight gingham are both possible.',
        ],
      },
      {
        heading: 'Certified Yarn-Dyed Options',
        paragraphs: [
          'Certified yarn-dyed fabric is available: GOTS and OCS certified cotton and BCI cotton, with OEKO-TEX Standard 100 on request, depending on the quality. We confirm what applies to each quality.',
        ],
      },
      {
        heading: 'Gingham Manufacturer and Exporter from India',
        paragraphs: [
          'We are a mill-direct manufacturer and exporter, supplying brands, importers and garment manufacturers abroad. Fabric is exported with full documentation. We make as per your requirement: tell us the quality, construction, width and quantity and we confirm.',
        ],
        links: [{ label: 'Yarn-dyed fabric', to: '/fabrics/yarn-dyed' }, { label: 'Checks', to: '/fabrics/yarn-dyed-checks' }, { label: 'Plaids and tartans', to: '/fabrics/yarn-dyed-plaid' }, { label: 'Stripes', to: '/fabrics/yarn-dyed-stripes' }, { label: 'How our sampling works', to: '/sampling' }],
      },
    ]}
    faq={[
      { q: 'What is the minimum order for yarn-dyed gingham?', a: 'Bulk orders start at 1,500 m per quality. Sampling and custom development start from 150 m. Both depend on the quality.' },
      { q: 'How long does it take?', a: 'It depends on the quality, construction and quantity. Send us your requirement and we confirm on enquiry.' },
      { q: 'Can you match my colours and check size?', a: 'Yes. Send us your colours (a Pantone reference or a sample) and the check size and we develop it, with lab dip approval before bulk.' },
      { q: 'Which weights and constructions can you make?', a: 'Any construction and any weight, developed to your requirement.' },
      { q: 'Is certified gingham available?', a: 'Certified yarn-dyed gingham is available, depending on the quality: GOTS and OCS certified cotton and BCI cotton, with OEKO-TEX Standard 100 on request.' },
    ]}
  />
);
export default YarnDyedGingham;
