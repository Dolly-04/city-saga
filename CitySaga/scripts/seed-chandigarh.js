const { MongoClient } = require('mongodb');

// Replace with your MongoDB connection string
const uri = 'mongodb://localhost:27017';
const dbName = 'yourdbname'; // Change to your DB name
const collectionName = 'cities'; // Change to your collection name

const chandigarhData = {
  city: 'Chandigarh',
  history: [
    { span: '🏛️', head: 'Foundation', para: 'Established in the 1950s to serve as the capital of Punjab and Haryana. Known for its grid layout and organized sectors.' },
    { span: '🏗️', head: 'Design', para: 'Masterplanned by Le Corbusier with emphasis on open spaces, architecture, and civic amenities — a first of its kind in India.' },
    { span: '🗂️', head: 'Administrative City', para: 'Though developed post-British rule, it carries administrative significance being the shared capital of Punjab & Haryana.' },
    { span: '🇮🇳', head: 'Post-Independence Symbol', para: 'Chandigarh represents the aspirations of a young India. A model city for urban planning and progress.' },
    { span: '🏙️', head: 'Modern City', para: 'Clean, green, and organized. Offers high quality of life and infrastructure, with a focus on sustainability.' },
    { span: '🌏', head: 'Global Influence', para: 'Featured in global architecture and planning textbooks. A UNESCO-recognized site for modernist urbanism.' }
  ],
  places: [
    { span: '🌳', head: 'Rock Garden', para: 'A creative space built from industrial waste by Nek Chand. Full of sculptures and waterfalls.', p1: '📍 Sector 1 |', p2: '🕐 9:00 AM - 7:00 PM', button: 'View Location' },
    { span: '🚣', head: 'Sukhna Lake', para: 'A peaceful man-made lake for boating, walking, and leisure with a stunning sunset view.', p1: '📍 Sector 1 |', p2: '🕐 5:00 AM - 9:00 PM', button: 'View Location' },
    { span: '🏛️', head: 'Capitol Complex', para: 'A UNESCO World Heritage Site designed by Le Corbusier. Houses government buildings and the Open Hand Monument.', p1: '📍 Sector 1 |', p2: '🕐 Guided Tour Only', button: 'View Location' },
    { span: '🏞️', head: 'Rose Garden', para: 'Asia’s largest rose garden with thousands of varieties. Hosts the annual Rose Festival.', p1: '📍 Sector 16 |', p2: '🕐 6:00 AM - 8:00 PM', button: 'View Location' },
    { span: '🧵', head: 'Government Museum', para: 'Displays Gandharan sculptures, miniatures, and contemporary art — a treasure of historical artifacts.', p1: '📍 Sector 10 |', p2: '🕐 10:00 AM - 4:30 PM', button: 'View Location' },
    { span: '🛍️', head: 'Elante Mall', para: 'One of North India’s biggest malls for shopping, dining, and entertainment.', p1: '📍 Industrial Area |', p2: '🕐 11:00 AM - 10:00 PM', button: 'View Location' }
  ],
  food: [
    { span: '🍗', head: 'Butter Chicken', para: 'Rich and creamy chicken curry, a Punjabi classic loved across the city' },
    { span: '🍛', head: 'Amritsari Kulcha', para: 'Stuffed bread served with spicy chole and tangy chutney' },
    { span: '🥙', head: 'Chole Bhature', para: 'Deep-fried bread with spicy chickpeas, a local favorite for breakfast' },
    { span: '🍦', head: 'Falooda Kulfi', para: 'Sweet frozen dessert served with vermicelli and rose syrup' }
  ],
  mustTry: [
    { span: '🌄', head: 'Morning Walk', para: 'Start your day with a jog along Sukhna Lake with a hot tea break' },
    { span: '🌆', head: 'Evening Market', para: 'Stroll through Sector 17 and enjoy local snacks and street performers' },
    { span: '🌃', head: 'Night view', para: 'End with dinner at a rooftop restaurant in Sector 26 or Elante Mall' }
  ],
  culture: [
    { span: '🎭', head: 'Art & Theater', para: 'Frequent events at Tagore Theatre and Alliance Française, showcasing local and international talent' },
    { span: '🎵', head: 'Music & Dance', para: 'Live performances, music schools, and vibrant dance festivals like Chandigarh Carnival' },
    { span: '🎉', head: 'Festivals', para: 'Celebrates Baisakhi, Diwali, Christmas, and Teej with joy and cultural programs' },
    { span: '📚', head: 'Literature', para: 'Hosts book fairs, poetry meets, and literary festivals in colleges and open spaces' },
    { span: '🖼️', head: 'Museums', para: 'Art Museum, Architecture Museum, and Natural History Museum offer rich insights' },
    { span: '🛍️', head: 'Shopping', para: 'From Sector 17 markets to high-end Elante Mall, Chandigarh is a shopping delight' }
  ],
  facts: [
    { span: '👥', head: '1.2M+', para: 'Population' },
    { span: '📏', head: '114', para: 'Area (sq km)' },
    { span: '🗣️', head: 'Hindi & Punjabi', para: 'Languages' },
    { span: '🌡️', head: '22°C', para: 'Average Temperature' }
  ],
  foot: [
    { head: '🚇 Transportation', con1: 'Extensive bus service', con2: 'Chandigarh Railway Station', con3: 'Chandigarh International Airport', con4: 'Auto-rickshaws & cabs' },
    { head: '🌿 Climate', con1: 'Hot summers (Apr–Jun)', con2: 'Monsoon (Jul–Sep)', con3: 'Mild winters (Oct–Feb)', con4: 'Best time: Oct–Mar' },
    { head: '🏛️ Government', con1: 'Union Territory', con2: 'Capital of Punjab & Haryana', con3: 'Chandigarh Administration', con4: 'High Court & Civil Secretariat' }
  ]
};

async function main() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection(collectionName);
    const result = await collection.insertOne(chandigarhData);
    console.log('Inserted document with _id:', result.insertedId);
  } finally {
    await client.close();
  }
}

main().catch(console.error);
