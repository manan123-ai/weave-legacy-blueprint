import FabricCategoryPage from '@/components/FabricCategoryPage';
import ydCheckGB from '@/assets/yarn-dyed-check-green-blue.jpg';
import ydTartan from '@/assets/organic-cotton-yarn-dyed-tartan-check.jpg';
import ydCheckBlue from '@/assets/yarn-dyed-check-blue-white.jpg';
import ydCheckRedBlue from '@/assets/yarn-dyed-check-red-blue.jpg';
import ydCheckYellow from '@/assets/yarn-dyed-check-yellow-natural.jpg';
import ydCheckSuiting from '@/assets/yarn-dyed-check-suiting-swatches.jpg';

const YarnDyedChecks = () => (
  <FabricCategoryPage
    slug="yarn-dyed-checks"
    productName="Yarn-Dyed Check Fabric"
    title="Yarn-Dyed Check Fabric — Every Kind of Check"
    metaTitle="Check Fabric Manufacturer India | Yarn-Dyed Checks | JNC"
    metaDescription="Yarn-dyed check fabric manufacturer in India: windowpane, houndstooth, madras, tattersall and twill checks, any weight, for garments and home. Mill-direct."
    keywords="check fabric manufacturer India, yarn dyed checks, twill check fabric, houndstooth windowpane madras fabric"
    intro="A check is a pattern of lines crossing in both directions. In yarn-dyed fabric the lines are woven from dyed yarn, so the check is part of the cloth. Janki Nath & Co. develops every kind of check, including twill checks, to your requirement."
    quickFacts={[
      'Bulk orders start at 1,500 m per quality',
      'Sampling and custom development from 150 m, depending on the quality',
      'Widths 48 to 120 inches, wider on order, ex Delhi',
      'Lead time confirmed per quality and quantity at the time of enquiry',
    ]}
    images={[
      { src: ydCheckGB, alt: 'Yarn-dyed woven check in green, blue and yellow' },
      { src: ydTartan, alt: 'Yarn-dyed woven tartan check fabric' },
      { src: ydCheckBlue, alt: 'Blue and white woven check fabric' },
      { src: ydCheckRedBlue, alt: 'Red and blue woven check fabric, close-up' },
      { src: ydCheckYellow, alt: 'Yellow and natural woven check fabric' },
      { src: ydCheckSuiting, alt: 'Assorted checked suiting fabric swatches' },
    ]}
    sections={[
      {
        heading: 'Checks We Develop',
        paragraphs: [
          'Small and large checks, windowpane (fine lines forming large open squares), houndstooth (a broken check with pointed shapes), madras (a light cotton check), tattersall and gingham-style checks. Twill checks, plain-weave checks and other constructions are all possible, in any weight.',
        ],
        bullets: [
          { label: 'Check types', value: 'Small · Large · Windowpane · Houndstooth · Madras · Tattersall · Gingham-style' },
          { label: 'Constructions', value: 'Plain weave · Twill checks · Other constructions to your requirement' },
          { label: 'Compositions', value: 'Cotton · Linen · Cotton/Linen · Viscose · Blends' },
          { label: 'Weight', value: 'Any construction and any weight, developed to your requirement.' },
        ],
      },
      {
        heading: 'Checks for Garments and Home',
        paragraphs: [
          'Shirts, blouses, dresses, trousers, co-ord sets, table linen, napkins, runners, cushion covers and curtains.',
        ],
      },
      {
        heading: 'Certified Yarn-Dyed Options',
        paragraphs: [
          'Certified yarn-dyed fabric is available: GOTS and OCS certified cotton and BCI cotton, with OEKO-TEX Standard 100 on request, depending on the quality. We confirm what applies to each quality.',
        ],
      },
      {
        heading: 'Checks Manufacturer and Exporter from India',
        paragraphs: [
          'We are a mill-direct manufacturer and exporter, supplying brands, importers and garment manufacturers abroad. Fabric is exported with full documentation. We make as per your requirement: tell us the quality, construction, width and quantity and we confirm.',
        ],
        links: [{ label: 'Yarn-dyed fabric', to: '/fabrics/yarn-dyed' }, { label: 'Gingham', to: '/fabrics/yarn-dyed-gingham' }, { label: 'Plaids and tartans', to: '/fabrics/yarn-dyed-plaid' }, { label: 'Stripes', to: '/fabrics/yarn-dyed-stripes' }, { label: 'How our sampling works', to: '/sampling' }],
      },
    ]}
    faq={[
      { q: 'What is the minimum order for yarn-dyed checks?', a: 'Bulk orders start at 1,500 m per quality. Sampling and custom development start from 150 m. Both depend on the quality.' },
      { q: 'How long does it take?', a: 'It depends on the quality, construction and quantity. Send us your requirement and we confirm on enquiry.' },
      { q: 'Do you make twill checks?', a: 'Yes. Twill checks, plain-weave checks and other constructions are developed to your requirement.' },
      { q: 'Can you develop my own check?', a: 'Yes. Send us the artwork or a sample, the colours and the end use, and we confirm what is possible.' },
      { q: 'Which weights can you make?', a: 'Any construction and any weight, developed to your requirement.' },
    ]}
  />
);
export default YarnDyedChecks;
