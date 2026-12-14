const initSqlJs = require('sql.js');
const bcrypt = require('bcryptjs');

let sqliteDb = null;
let mysqlConn = null;
let readyPromise = null;

function stripSchema(sql) {
  return sql.replace(/restaurant_review\./gi, '');
}

function initDatabase() {
  if (readyPromise) return readyPromise;

  if (process.env.MYSQL_HOST) {
    const mysql = require('mysql');
    mysqlConn = mysql.createConnection({
      host: process.env.MYSQL_HOST,
      port: process.env.MYSQL_PORT || '3306',
      user: process.env.MYSQL_USER || 'root',
      password: process.env.MYSQL_PASSWORD || '',
      database: process.env.MYSQL_DATABASE || 'restaurant_review'
    });
    readyPromise = new Promise((resolve, reject) => {
      mysqlConn.connect((err) => {
        if (err) return reject(err);
        console.log('Connected to MySQL DB');
        resolve();
      });
    });
    return readyPromise;
  }

  readyPromise = initSqlJs().then((SQL) => {
    sqliteDb = new SQL.Database();

    sqliteDb.run(`
      CREATE TABLE restaurant (
        _id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        thumb TEXT NOT NULL,
        thumb2 TEXT NOT NULL,
        thumb3 TEXT NOT NULL,
        description TEXT NOT NULL,
        type_of_restaurant TEXT NOT NULL,
        location TEXT NOT NULL,
        opening_hours TEXT NOT NULL,
        cuisines TEXT NOT NULL,
        rating REAL NOT NULL
      );
      CREATE TABLE user_info (
        user_id TEXT PRIMARY KEY,
        password TEXT NOT NULL,
        first_name TEXT,
        last_name TEXT,
        mobile_number TEXT,
        gender TEXT,
        email_address TEXT,
        profile_picture TEXT,
        address TEXT
      );
      CREATE TABLE review (
        _id INTEGER PRIMARY KEY AUTOINCREMENT,
        restaurant_id INTEGER NOT NULL,
        user_id TEXT NOT NULL,
        review TEXT NOT NULL,
        date_posted TEXT NOT NULL,
        rating INTEGER NOT NULL
      );
      CREATE TABLE favourites (
        _id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id TEXT NOT NULL,
        restaurant_id INTEGER NOT NULL
      );
    `);

    const demoHash = bcrypt.hashSync('demo123', 10);
    const aliceHash = bcrypt.hashSync('password123', 10);

    const insertUser = sqliteDb.prepare(
      'INSERT INTO user_info (user_id, password, first_name, last_name, mobile_number, gender, email_address, profile_picture, address) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    insertUser.run(['demo', demoHash, 'Dominic', 'Frias', '94515345', 'Male', 'demo@feastersden.app', 'images/default-user-picture.jpg', 'Singapore']);
    insertUser.run(['foodie_sg', aliceHash, 'Rachel', 'Tan', '91234567', 'Female', 'rachel@feastersden.app', 'images/default-user-picture.jpg', 'Tampines, Singapore']);
    insertUser.free();

    const restaurants = [
      ['Aburi-EN', 'images/restaurants/aburiEN1.png', 'images/restaurants/aburiEN2.jpg', 'images/restaurants/aburiEN3.jpg', 'Aburi-style Japanese donburi restaurant featuring flame-seared pork, Miyazaki wagyu, and signature dons.', 'Casual Dining', 'VivoCity / Tampines Mall, Singapore', '11:00 AM - 10:00 PM', 'Japanese', 4.5],
      ['Ayam Penyet President', 'images/restaurants/ayamPenyetPresident1.jpg', 'images/restaurants/ayamPenyetPresident2.jpg', 'images/restaurants/ayamPenyetPresident3.jpg', 'Halal-certified Indonesian smashed fried chicken served with spicy sambal belacan and fragrant rice.', 'Casual Dining', 'Lucky Plaza / Tampines 1, Singapore', '11:00 AM - 9:30 PM', 'Malay', 4.3],
      ['Burger King', 'images/restaurants/burgerKing1.jpg', 'images/restaurants/burgerKing2.jpg', 'images/restaurants/burgerKing3.jpeg', 'Flame-grilled Whopper burgers, crispy fries, and quick meals across Singapore.', 'Fast Food', 'Multiple Outlets, Singapore', '7:00 AM - 11:00 PM', 'American', 4.0],
      ['Clinton Street Baking Co.', 'images/restaurants/clintonStreetBakery1.jpg', 'images/restaurants/clintonStreetBakery2.jpg', 'images/restaurants/clintonStreetBakery3.jpg', 'New York-inspired brunch cafe famed for fluffy pancakes, warm maple butter, and chicken & waffles.', 'Cafe', '31 Purvis St, Singapore', '8:30 AM - 6:00 PM', 'American', 4.6],
      ['Din Tai Fung', 'images/restaurants/dinTaiFung1.png', 'images/restaurants/dinTaiFung2.jpg', 'images/restaurants/dinTaiFung3.png', 'World-renowned Taiwanese restaurant specializing in delicate 18-fold Xiao Long Bao and egg fried rice.', 'Casual Dining', 'Paragon / Marina Bay Sands, Singapore', '11:00 AM - 10:00 PM', 'Chinese', 4.8],
      ['KFC', 'images/restaurants/kfc1.png', 'images/restaurants/kfc2.jpg', 'images/restaurants/kfc3.jpg', 'Original Recipe and Hot & Crispy fried chicken paired with whipped potato and Zinger burgers.', 'Fast Food', 'Multiple Outlets, Singapore', '10:00 AM - 10:00 PM', 'American', 3.9],
      ['Kiseki Japanese Buffet', 'images/restaurants/kisekiJapaneseBuffetRestaurant1.png', 'images/restaurants/kisekiJapaneseBuffetRestaurant2.jpg', 'images/restaurants/kisekiJapaneseBuffetRestaurant3.jpg', 'Generous Japanese buffet offering fresh sashimi, teppanyaki, yakitori, and tempura.', 'Casual Dining', 'Orchard Central #08-01, Singapore', '11:30 AM - 10:00 PM', 'Japanese', 4.2],
      ['Knockhouse Cafe', 'images/restaurants/knockhouseCafe1.JPG', 'images/restaurants/knockhouseCafe2.jpeg', 'images/restaurants/knockhouseCafe3.jpeg', 'Cozy neighborhood specialty coffee bar serving pour-overs, pastries, and brunch plates.', 'Cafe', 'Upper Thomson Rd, Singapore', '9:00 AM - 9:00 PM', 'American', 4.4],
      ["McDonald's", 'images/restaurants/macDonalds1.jpg', 'images/restaurants/macDonalds2.jpg', 'images/restaurants/macDonalds3.jpg', 'Classic fast food favorites including McSpicy, Filet-O-Fish, and McCafe drinks.', 'Fast Food', 'Islandwide, Singapore', '24 Hours', 'American', 4.1],
      ['Monster Curry', 'images/restaurants/monsterCurry1.png', 'images/restaurants/monsterCurry2.jpg', 'images/restaurants/monsterCurry3.jpg', 'Japanese demi-glace curry served on oversized plates with crispy katsu and adjustable spice levels.', 'Casual Dining', 'ION Orchard / Tampines 1, Singapore', '11:00 AM - 10:00 PM', 'Japanese', 4.4],
      ['Palm Beach Seafood', 'images/restaurants/palmBeachSeafoodRestaurant1.JPG', 'images/restaurants/palmBeachSeafoodRestaurant2.jpg', 'images/restaurants/palmBeachSeafoodRestaurant3.jpg', 'Iconic waterfront seafood destination famous for Singapore Chilli Crab and Black Pepper Crab.', 'Fine Dining', 'One Fullerton, Singapore', '12:00 PM - 10:30 PM', 'Chinese', 4.7],
      ['PastaMania', 'images/restaurants/pastamania1.png', 'images/restaurants/pastamania2.jpg', 'images/restaurants/pastamania3.jpg', 'Accessible Italian-style pasta, pizzas, and baked rice dishes popular across Singapore.', 'Casual Dining', 'Bugis Junction / Tampines Mall, Singapore', '11:00 AM - 10:00 PM', 'American', 3.8],
      ['Prata Wala', 'images/restaurants/prataWala1.jpg', 'images/restaurants/prataWala2.jpg', 'images/restaurants/prataWala3.jpg', 'Crispy roti prata, butter chicken briyani, and authentic Indian curries.', 'Fast Food', 'Jurong Point / Nex, Singapore', '10:00 AM - 10:00 PM', 'Indian', 4.2],
      ['Revolver', 'images/restaurants/revolver1.JPG', 'images/restaurants/revolver2.jpg', 'images/restaurants/revolver3.jpg', 'Wood-fired contemporary Indian grill offering bold tasting menus from an open kitchen.', 'Fine Dining', '56 Tras St, Singapore', '6:00 PM - 11:00 PM', 'Indian', 4.9],
      ['Saizeriya', 'images/restaurants/saizeriya1.png', 'images/restaurants/saizeriya2.jpg', 'images/restaurants/saizeriya3.jpg', 'Budget-friendly casual dining spot known for baked doria, pastas, and garlic focaccia.', 'Casual Dining', 'Orchard Gateway / Hougang Mall, Singapore', '11:00 AM - 10:00 PM', 'American', 4.0],
      ['Starbucks', 'images/restaurants/starbucks1.jpg', 'images/restaurants/starbucks2.jpg', 'images/restaurants/starbucks3.jpg', 'Specialty coffeehouse with espresso beverages, Frappuccinos, and bakery treats.', 'Cafe', 'Islandwide, Singapore', '7:30 AM - 10:00 PM', 'American', 4.1],
      ['Straits Cafe', 'images/restaurants/straitsCafe1.png', 'images/restaurants/straitsCafe2.jpg', 'images/restaurants/straitsCafe3.jpeg', 'Heritage buffet serving Peranakan, Malay, and local Singaporean comfort classics.', 'Fine Dining', 'Rendezvous Hotel, Singapore', '12:00 PM - 10:00 PM', 'Malay', 4.3],
      ['Takagi Ramen', 'images/restaurants/takagiRamen1.png', 'images/restaurants/takagiRamen2.jpg', 'images/restaurants/takagiRamen3.jpg', '24-hour ramen bar serving rich tonkotsu broth and springy Hakata-style noodles.', 'Delivery only', 'Woodlands / Ang Mo Kio, Singapore', '24 Hours', 'Japanese', 4.3],
      ['Tori-Q', 'images/restaurants/toriQ1.png', 'images/restaurants/toriQ2.jpg', 'images/restaurants/toriQ3.jpg', 'Quick-service Japanese yakitori skewers glazed in sweet-savory tare sauce over rice.', 'Delivery only', 'Tampines MRT / Bugis, Singapore', '10:30 AM - 9:30 PM', 'Japanese', 4.2]
    ];

    const insertRest = sqliteDb.prepare(
      'INSERT INTO restaurant (title, thumb, thumb2, thumb3, description, type_of_restaurant, location, opening_hours, cuisines, rating) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    for (const r of restaurants) insertRest.run(r);
    insertRest.free();

    const insertReview = sqliteDb.prepare(
      'INSERT INTO review (restaurant_id, user_id, review, date_posted, rating) VALUES (?, ?, ?, ?, ?)'
    );
    insertReview.run([1, 'demo', 'Flame-seared pork donburi was super tender and flavorful!', '2026-12-01', 5]);
    insertReview.run([5, 'foodie_sg', 'Xiao Long Bao skin is paper thin and full of rich broth.', '2026-12-03', 5]);
    insertReview.run([14, 'demo', 'Incredible wood-fired flavors and open kitchen atmosphere.', '2026-12-05', 5]);
    insertReview.free();

    console.log('Connected to embedded SQLite (sql.js) demo DB with 19 seeded restaurants');
  });

  return readyPromise;
}

const connection = {
  ready: initDatabase,
  query(sql, params, callback) {
    if (typeof params === 'function') {
      callback = params;
      params = [];
    }
    const normalizedParams = Array.isArray(params) ? params : (params !== undefined && params !== null ? [params] : []);

    if (mysqlConn) {
      return mysqlConn.query(sql, normalizedParams, callback);
    }

    initDatabase().then(() => {
      try {
        const cleanSql = stripSchema(sql).trim();
        const isSelect = /^\s*select\b/i.test(cleanSql);
        if (isSelect) {
          const stmt = sqliteDb.prepare(cleanSql);
          stmt.bind(normalizedParams);
          const rows = [];
          while (stmt.step()) {
            rows.push(stmt.getAsObject());
          }
          stmt.free();
          if (callback) callback(null, rows);
        } else {
          sqliteDb.run(cleanSql, normalizedParams);
          const res = sqliteDb.exec('SELECT last_insert_rowid() AS id, changes() AS affectedRows');
          const insertId = res[0] ? res[0].values[0][0] : 0;
          const affectedRows = res[0] ? res[0].values[0][1] : 0;
          if (callback) callback(null, { insertId, affectedRows });
        }
      } catch (err) {
        if (callback) callback(err, null);
      }
    }).catch((err) => {
      if (callback) callback(err, null);
    });
  }
};

module.exports = connection;
