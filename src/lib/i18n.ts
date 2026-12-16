export const copy = {
  en: {
    home:'Home', catalogue:'Catalogue', marble:'Marble', granite:'Granite', floorTiles:'Floor Tiles',
    wallTiles:'Wall Tiles', displays:'Displays', contact:'Contact', search:'Search products...',
    all:'All products', enquire:'Enquire on WhatsApp', price:'Price', from:'Starting at',
    dashboard:'Dashboard', products:'Products', addProduct:'Add product', signIn:'Sign in',
    logout:'Log out', title:'Product name', category:'Category', size:'Size', finish:'Finish',
    description:'Description', priceInr:'Price (₹)', photos:'Product photos', save:'Save product',
    publish:'Published', draft:'Draft', edit:'Edit', delete:'Delete', noProducts:'No products found.',
    welcome:'Explore our collection from the comfort of your home.',
  },
  hi: {
    home:'होम', catalogue:'कैटलॉग', marble:'मार्बल', granite:'ग्रेनाइट', floorTiles:'फ्लोर टाइल्स',
    wallTiles:'वॉल टाइल्स', displays:'डिस्प्ले', contact:'संपर्क', search:'प्रोडक्ट खोजें...',
    all:'सभी प्रोडक्ट', enquire:'WhatsApp पर पूछताछ करें', price:'कीमत', from:'शुरुआती कीमत',
    dashboard:'डैशबोर्ड', products:'प्रोडक्ट', addProduct:'प्रोडक्ट जोड़ें', signIn:'लॉगिन',
    logout:'लॉगआउट', title:'प्रोडक्ट का नाम', category:'कैटेगरी', size:'साइज़', finish:'फिनिश',
    description:'विवरण', priceInr:'कीमत (₹)', photos:'प्रोडक्ट फोटो', save:'सेव करें',
    publish:'प्रकाशित', draft:'ड्राफ्ट', edit:'एडिट', delete:'हटाएं', noProducts:'कोई प्रोडक्ट नहीं मिला।',
    welcome:'अपने घर से हमारी कलेक्शन देखें।',
  }
} as const;
export type Lang = keyof typeof copy;
