import FabricCategoryPage from '@/components/FabricCategoryPage';
import ydPlaidA from '@/assets/organic-cotton-yarn-dyed-red-plaid.jpg';
import ydPlaidB from '@/assets/yarn-dyed-plaid-red.jpg';
import ydPlaidRedBlack from '@/assets/yarn-dyed-plaid-red-black.jpg';
import ydTartan from '@/assets/yarn-dyed-tartan-green-red-navy.jpg';
import ydPlaidBlue from '@/assets/yarn-dyed-plaid-blue-white.jpg';
import ydPlaidTeal from '@/assets/yarn-dyed-plaid-red-teal.jpg';

const YarnDyedPlaid = () => (
  <FabricCategoryPage
    slug="yarn-dyed-plaid"
    productName="Yarn-Dyed Plaid and Tartan Fabric"
    title="Yarn-Dyed Plaid and Tartan Fabric — Light to Heavy"
    metaTitle="Plaid & Tartan Fabric Manufacturer India | Yarn-Dyed | JNC"
    metaDescription="Yarn-dyed plaid and tartan fabric manufacturer in India: multi-colour plaids in plain weave and twill, light and heavy weights, for garments and home. Mill-direct."
    keywords="plaid fabric manufacturer India, tartan fabric exporter, yarn dyed plaid, twill plaid fabric"
    intro="A plaid is a wide, layered check in several colours, and a tartan is a traditional plaid pattern. In yarn-dyed fabric the colours are woven from dyed yarn, so the plaid is part of the cloth. Janki Nath & Co. develops yarn-dyed plaids to your requirement."
    quickFacts={[
      'Bulk orders start at 1,500 m per quality',
      'Sampling and custom development from 150 m, depending on the quality',
      'Widths 48 to 120 inches, wider on order, ex Delhi',
      'Lead time confirmed per quality and quantity at the time of enquiry',
    ]}
    images={[
      { src: ydPlaidA, alt: 'Yarn-dyed woven plaid fabric in red, black and white' },
      { src: ydPlaidB, alt: 'Yarn-dyed woven plaid fabric, close view' },
      { src: ydPlaidRedBlack, alt: 'Red, black and white plaid woven fabric with folds' },
      { src: ydTartan, alt: 'Navy tartan woven fabric with green and red lines' },
      { src: ydPlaidBlue, alt: 'Blue and white plaid woven fabric, close-up' },
      { src: ydPlaidTeal, alt: 'Red plaid woven fabric with teal and white lines' },
    ]}
    sections={[
      {
        heading: 'Plaids We Develop',
        paragraphs: [
          'We develop plaids and tartans to your requirement: colours, repeat size, construction and weight. They can be woven in plain weave, twill and other constructions, in cotton, linen, viscose and blends, from light shirting weights to heavier cloth.',
        ],
        bullets: [
          { label: 'Constructions', value: 'Plain weave · Twill plaids · Other constructions to your requirement' },
          { label: 'Compositions', value: 'Cotton · Linen · Cotton/Linen · Viscose · Blends' },
          { label: 'Colours', value: 'Multi-colour plaids, to your colour card' },
          { label: 'Weight', value: 'Any construction and any weight, developed to your requirement.' },
        ],
      },
      {
        heading: 'Plaids for Garments and Home',
        paragraphs: [
          'Shirts, shirt-jackets, dresses, skirts, trousers, scarves, throws, cushion covers and curtains.',
        ],
      },
      {
        heading: 'Certified Yarn-Dyed Options',
        paragraphs: [
          'Certified yarn-dyed fabric is available: GOTS and OCS certified cotton and BCI cotton, with OEKO-TEX Standard 100 on request, depending on the quality. We confirm what applies to each quality.',
        ],
      },
      {
        heading: 'Plaids and Tartans Manufacturer and Exporter from India',
        paragraphs: [
          'We are a mill-direct manufacturer and exporter, supplying brands, importers and garment manufacturers abroad. Fabric is exported with full documentation. We make as per your requirement: tell us the quality, construction, width and quantity and we confirm.',
        ],
        links: [{ label: 'Yarn-dyed fabric', to: '/fabrics/yarn-dyed' }, { label: 'Gingham', to: '/fabrics/yarn-dyed-gingham' }, { label: 'Checks', to: '/fabrics/yarn-dyed-checks' }, { label: 'Stripes', to: '/fabrics/yarn-dyed-stripes' }, { label: 'How our sampling works', to: '/sampling' }],
      },
    ]}
    faq={[
      { q: 'What is the minimum order for yarn-dyed plaids and tartans?', a: 'Bulk orders start at 1,500 m per quality. Sampling and custom development start from 150 m. Both depend on the quality.' },
      { q: 'How long does it take?', a: 'It depends on the quality, construction and quantity. Send us your requirement and we confirm on enquiry.' },
      { q: 'Do you make twill plaids?', a: 'Yes. Plaids in twill, plain weave and other constructions are developed to your requirement.' },
      { q: 'Can you match my colours?', a: 'Yes. Send us your colours and the repeat and we develop it, with lab dip approval before bulk.' },
      { q: 'Which weights can you make?', a: 'Any construction and any weight, developed to your requirement.' },
    ]}
  />
);
export default YarnDyedPlaid;
