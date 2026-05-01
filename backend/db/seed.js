import bcrypt from 'bcryptjs';
import db from './index.js';

// Xóa dữ liệu cũ
db.exec(`
  DELETE FROM order_details;
  DELETE FROM orders;
  DELETE FROM products;
  DELETE FROM categories;
  DELETE FROM users;
  DELETE FROM contacts;
  DELETE FROM sqlite_sequence WHERE name IN ('categories','products','users','orders','order_details','contacts');
`);

// Categories
const insertCat = db.prepare(
  'INSERT INTO categories (name,slug,description,icon) VALUES (?,?,?,?)'
);
[
  ['Sữa Rửa Mặt',   'sua-rua-mat',   'Làm sạch dịu nhẹ, loại bỏ bụi bẩn','🫧'],
  ['Toner & Essence','toner',         'Cân bằng pH, cấp ẩm bước đầu tiên', '💧'],
  ['Serum & Ampoule','serum',         'Đặc trị các vấn đề da chuyên sâu',  '✨'],
  ['Kem Dưỡng Ẩm',  'kem-duong',     'Khóa ẩm và nuôi dưỡng làn da',      '🌿'],
  ['Kem Chống Nắng','kem-chong-nang', 'Bảo vệ da khỏi tia UV gây hại',     '☀️'],
  ['Mặt Nạ',        'mat-na',        'Dưỡng da chuyên sâu với mặt nạ',    '💆'],
].forEach(r => insertCat.run(...r));

// Products
const insertProd = db.prepare(`
  INSERT INTO products
    (category_id,name,slug,description,ingredients,how_to_use,price,discount_price,image,stock,is_new,is_bestseller,is_sale)
  VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)
`);

const products = [
  // Sữa Rửa Mặt (cat 1)
  [1,'CeraVe Hydrating Facial Cleanser','cerave-hydrating-cleanser','Sữa rửa mặt dưỡng ẩm với ceramides và hyaluronic acid, nhẹ nhàng làm sạch không làm mất độ ẩm. Lý tưởng cho da khô và nhạy cảm.','Ceramide NP, AP, EOP, Hyaluronic Acid, Niacinamide','Thoa lên mặt ướt, massage nhẹ 30 giây rồi rửa sạch.',280000,null,'https://picsum.photos/seed/sc1/400/400',120,1,0,0],
  [1,'La Roche-Posay Toleriane Cleanser','lrp-toleriane-cleanser','Sữa rửa mặt cho da nhạy cảm với nước Thermal La Roche-Posay, làm sạch nhẹ nhàng, duy trì hàng rào bảo vệ da.','Aqua, Glycerin, Thermal Spring Water, Ceramide-3','Dùng sáng và tối, massage nhẹ rồi rửa sạch.',350000,315000,'https://picsum.photos/seed/sc2/400/400',80,0,1,1],
  [1,'COSRX Low pH Good Morning Cleanser','cosrx-low-ph-cleanser','Gel rửa mặt pH thấp 5.0, làm sạch hiệu quả, se khít lỗ chân lông và ngừa mụn.','BHA, Tea Tree Oil, Allantoin','Tạo bọt với nước ấm, massage 30 giây rồi rửa sạch.',195000,null,'https://picsum.photos/seed/sc3/400/400',150,1,1,0],
  [1,'Simple Kind to Skin Facial Wash','simple-facial-wash','Không hương liệu, không paraben, dịu nhẹ cho mọi loại da đặc biệt da nhạy cảm.','Glycerin, Panthenol, Bisabolol, Pro-Vitamin B5','Xoa nhẹ lên mặt ướt, tạo bọt rồi rửa sạch.',145000,null,'https://picsum.photos/seed/sc4/400/400',200,1,0,0],
  [1,'Bioderma Sensibio H2O Micellar Water','bioderma-sensibio-h2o','Nước tẩy trang micellar dịu nhẹ cho da nhạy cảm, làm sạch và tẩy trang không cần rửa lại.','PEG-6 Caprylic Glycerides, Cucumber Extract','Thấm bông tẩy trang và lau nhẹ lên mặt.',380000,342000,'https://picsum.photos/seed/sc5/400/400',90,0,1,1],
  // Toner (cat 2)
  [2,'Klairs Supple Preparation Unscented Toner','klairs-supple-toner','Toner không mùi với hyaluronic acid và chiết xuất thực vật, cấp ẩm sâu và làm dịu da kích ứng.','Hyaluronic Acid, Betaine, Centella Asiatica','Sau rửa mặt, thoa lên mặt bằng tay hoặc bông.',480000,null,'https://picsum.photos/seed/sc6/400/400',75,1,1,0],
  [2,'Some By Mi AHA BHA PHA Toner','somebymi-aha-bha-toner','Toner tẩy da chết 3 acid, trị mụn và làm sáng da hiệu quả trong 30 ngày.','AHA 10%, BHA 0.5%, PHA 5%, Tea Tree, Centella','Thoa nhẹ sau rửa mặt, dùng tối + SPF ban ngày.',380000,342000,'https://picsum.photos/seed/sc7/400/400',100,0,1,1],
  [2,'Thayers Witch Hazel Rose Petal Toner','thayers-witch-hazel','Toner hoa hồng với witch hazel, se khít lỗ chân lông, cân bằng dầu nhờn.','Hamamelis Virginiana, Aloe Vera, Rose Petal Water','Thấm bông và lau nhẹ khắp mặt sau rửa.',248000,null,'https://picsum.photos/seed/sc8/400/400',85,0,0,0],
  [2,'Innisfree Green Tea Seed Serum','innisfree-green-tea-serum','Serum-toner từ hạt trà xanh Jeju, cấp ẩm 72 giờ và chống oxy hóa mạnh.','Green Tea Seed Extract 80%, Hyaluronic Acid','Nhỏ vài giọt lên lòng bàn tay, thoa đều khắp mặt.',520000,468000,'https://picsum.photos/seed/sc9/400/400',70,1,0,1],
  [2,'COSRX Snail Mucin 96 Essence','cosrx-snail-essence','Essence chiết xuất ốc sên 96%, phục hồi da tổn thương, mờ sẹo và cấp ẩm sâu.','Snail Secretion Filtrate 96%, Sodium Hyaluronate','Thoa 2-3 giọt lên mặt sau toner.',520000,null,'https://picsum.photos/seed/sc10/400/400',110,0,1,0],
  [2,'Missha Time Revolution First Essence','missha-first-essence','Essence lên men 80%, tái tạo da, làm sáng và cải thiện kết cấu da.','Saccharomyces Ferment 80.68%, Niacinamide, Adenosine','Thoa đều sau toner trước các bước serum.',520000,null,'https://picsum.photos/seed/sc11/400/400',80,0,1,0],
  // Serum (cat 3)
  [3,'The Ordinary Niacinamide 10% + Zinc 1%','the-ordinary-niacinamide','Serum niacinamide nồng độ cao, kiểm soát dầu, thu nhỏ lỗ chân lông và mờ thâm.','Niacinamide 10%, Zinc PCA 1%','Sáng và tối, thoa trước kem dưỡng.',280000,null,'https://picsum.photos/seed/sc12/400/400',150,1,1,0],
  [3,'SkinCeuticals C E Ferulic Serum','skinceuticals-c-e-ferulic','Serum vitamin C 15% cao cấp, chống oxy hóa cực mạnh, làm sáng và trẻ hóa da.','L-Ascorbic Acid 15%, Alpha Tocopherol, Ferulic Acid 0.5%','Mỗi sáng, nhỏ 4-5 giọt trước kem chống nắng.',2800000,2520000,'https://picsum.photos/seed/sc13/400/400',30,0,1,1],
  [3,'La Roche-Posay Pure Retinol Serum B3','lrp-retinol-serum','Serum retinol với niacinamide, chống lão hóa và mờ nếp nhăn ban đêm.','Retinol 0.3%, Niacinamide 5%, Hyaluronic Acid','Buổi tối sau toner, 2-3 lần/tuần đầu.',980000,null,'https://picsum.photos/seed/sc14/400/400',45,1,0,0],
  [3,'COSRX BHA Blackhead Power Liquid','cosrx-bha-blackhead','Serum BHA 4% trị mụn đầu đen, làm sạch lỗ chân lông sâu và kiểm soát bã nhờn.','Betaine Salicylate 4%, Willow Bark Water','Thoa lên vùng cần trị sau toner, dùng tối.',350000,315000,'https://picsum.photos/seed/sc15/400/400',95,1,1,1],
  [3,'Neutrogena Hydro Boost HA Serum','neutrogena-hydro-boost-serum','Serum hyaluronic acid cấp ẩm tức thì, làm da căng mọng như nước.','Hyaluronic Acid, Glycerin, Trehalose','Sáng và tối, thoa sau toner trước kem dưỡng.',450000,405000,'https://picsum.photos/seed/sc16/400/400',80,0,0,1],
  [3,"Paula's Choice 2% BHA Liquid Exfoliant",'paulas-choice-bha-2','BHA 2% salicylic acid, tẩy tế bào chết lỗ chân lông, trị mụn đầu đen hiệu quả.','Salicylic Acid 2%, Green Tea Extract','Thoa bằng bông cotton lên vùng cần trị sau toner.',680000,612000,'https://picsum.photos/seed/sc17/400/400',70,0,1,1],
  // Kem Dưỡng (cat 4)
  [4,'CeraVe Daily Moisturising Lotion','cerave-daily-moisturiser','Kem dưỡng ẩm nhẹ với ceramides và hyaluronic acid, không nhờn, không bít lỗ chân lông.','Ceramide NP, AP, EOP, Hyaluronic Acid, Niacinamide','Thoa đều sau serum, sáng và tối.',380000,null,'https://picsum.photos/seed/sc18/400/400',100,1,1,0],
  [4,'Olay Regenerist Micro-Sculpting Cream','olay-regenerist-cream','Kem dưỡng đêm với amino-peptide complex, mờ nếp nhăn và căng bóng da qua đêm.','Amino-Peptide Complex II, Glycerin, Hyaluronic Acid','Tối, thoa lên mặt và cổ sau serum.',650000,585000,'https://picsum.photos/seed/sc19/400/400',65,0,1,1],
  [4,'Hada Labo Gokujyun Premium Lotion','hada-labo-gokujyun','Kem dưỡng Nhật với 5 loại hyaluronic acid, cấp ẩm siêu sâu.','5 Types Hyaluronic Acid, Collagen, Ceramide, Squalane','Thoa sau toner, sáng và tối.',320000,null,'https://picsum.photos/seed/sc20/400/400',130,1,1,0],
  [4,'Laneige Water Bank Blue HA Cream','laneige-water-bank-cream','Kem cấp nước với Blue Hyaluronic Acid từ tảo xanh biển, dưỡng ẩm 24 giờ.','Blue Hyaluronic Acid, Sea Water, Algae Extract','Thoa sau serum sáng và tối.',880000,792000,'https://picsum.photos/seed/sc21/400/400',70,1,0,1],
  [4,'Embryolisse Lait-Crème Concentré','embryolisse-lait-creme','Kem dưỡng đa năng với sữa và shea butter, nuôi dưỡng da được makeup artist ưa dùng.','Shea Butter, Aloe Vera, Soy Protein','Dùng làm kem dưỡng, primer hoặc mặt nạ ngủ.',720000,null,'https://picsum.photos/seed/sc22/400/400',55,0,0,0],
  // Chống Nắng (cat 5)
  [5,'Anessa Perfect UV Sunscreen SPF50+','anessa-perfect-uv-spf50','Kem chống nắng Shiseido SPF50+ PA++++ chống nước và mồ hôi, bảo vệ toàn diện.','Zinc Oxide, Titanium Dioxide, Hyaluronic Acid, Collagen','Thoa đều 15 phút trước ra nắng, thoa lại mỗi 2 giờ.',580000,522000,'https://picsum.photos/seed/sc23/400/400',90,0,1,1],
  [5,'La Roche-Posay Anthelios SPF50+','lrp-anthelios-spf50','Kem chống nắng cao cấp SPF50+ cho da nhạy cảm, kết cấu mỏng nhẹ không gây kích ứng.','Mexoryl XL, Mexoryl SX, Thermal Spring Water','Thoa đều 20 phút trước tiếp xúc ánh nắng.',680000,null,'https://picsum.photos/seed/sc24/400/400',75,1,1,0],
  [5,'Skin Aqua Tone Up UV Essence SPF50+','skin-aqua-tone-up','SPF50+ dạng essence, kiềm dầu và nâng tone da. Kết cấu nhẹ, thấm nhanh.','UV Filter, Niacinamide, Hyaluronic Acid','Bước cuối trong quy trình dưỡng da buổi sáng.',285000,256500,'https://picsum.photos/seed/sc25/400/400',120,1,0,1],
  [5,'Round Lab Birch Juice Sunscreen SPF50+','round-lab-birch-sunscreen','SPF50+ với chiết xuất bạch dương, dưỡng ẩm và bảo vệ da toàn diện.','Birch Juice, Hyaluronic Acid, Centella Asiatica','Thoa trên mặt và cổ sau bước dưỡng da.',420000,378000,'https://picsum.photos/seed/sc26/400/400',85,1,0,1],
  [5,'Neutrogena Ultra Sheer Dry-Touch SPF50+','neutrogena-ultra-sheer','Kết cấu dry-touch không nhờn, không trắng da. Công thức Helioplex bảo vệ tối ưu.','Helioplex Technology, Avobenzone, Homosalate','Thoa đều 20 phút trước ra nắng.',350000,null,'https://picsum.photos/seed/sc27/400/400',100,0,0,0],
  // Mặt Nạ (cat 6)
  [6,'Mediheal N.M.F Aquaring Ampoule Mask','mediheal-nmf-aquaring','Mặt nạ giấy cấp nước chuyên sâu với N.M.F, phục hồi độ ẩm da khô mệt mỏi.','N.M.F, Hyaluronic Acid, Beta-Glucan','Đắp 20-30 phút, nhấc ra và vỗ nhẹ essence còn lại.',45000,null,'https://picsum.photos/seed/sc28/400/400',500,1,1,0],
  [6,'Dr.Jart+ Cicapair Tiger Grass Mask','drjart-cicapair-tiger','Mặt nạ phục hồi với Centella Asiatica 50%, làm dịu đỏ rát và phục hồi da nhanh chóng.','Centella Asiatica Extract 50%, Madecassoside','Đắp 25 phút, massage phần essence vào da.',85000,76500,'https://picsum.photos/seed/sc29/400/400',200,0,1,1],
  [6,'Innisfree Super Volcanic Clay Mask','innisfree-volcanic-clay','Mặt nạ đất sét tro núi lửa Jeju, hút sạch bã nhờn và thu nhỏ lỗ chân lông.','Jeju Volcanic Scoria, Kaolin, Bentonite, Tea Tree','Thoa đều, để 15 phút rồi rửa sạch với nước ấm.',250000,null,'https://picsum.photos/seed/sc30/400/400',150,0,1,0],
  [6,'Laneige Lip Sleeping Mask Berry','laneige-lip-sleeping-mask','Mặt nạ ngủ môi với Berry Mix Complex, dưỡng ẩm và mềm môi qua đêm.','Berry Mix Complex, Murumuru Seed Butter, Vitamin C','Thoa lên môi trước khi ngủ, rửa sáng hôm sau.',380000,342000,'https://picsum.photos/seed/sc31/400/400',120,1,0,1],
  [6,"Kiehl's Brightening Clay Mask",'kiehls-brightening-clay','Mặt nạ đất sét vitamin C làm sáng và đều màu da, thu nhỏ lỗ chân lông.','White Clay, Vitamin C, Centella Asiatica, Zinc','Thoa lên mặt sạch, để 10-15 phút rồi rửa sạch.',750000,null,'https://picsum.photos/seed/sc32/400/400',60,1,0,0],
];

const seedProds = db.transaction(() => {
  products.forEach(p => insertProd.run(...p));
});
seedProds();

// Admin
const hash = bcrypt.hashSync('admin123', 10);
db.prepare(`INSERT INTO users (fullname,username,email,phone,address,password,role) VALUES (?,?,?,?,?,?,?)`)
  .run('Quản Trị Viên', 'admin', 'admin@skincarevn.vn', '0123456789', 'Hà Nội', hash, 'admin');

console.log('✅ Seed hoàn tất: 32 sản phẩm, 6 danh mục, 1 admin (admin/admin123)');

// Chỉ exit khi chạy trực tiếp (npm run seed), không exit khi được import
const isMain = process.argv[1]?.endsWith('seed.js');
if (isMain) process.exit(0);
