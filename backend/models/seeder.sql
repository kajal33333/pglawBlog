-- ======================================
-- Seeder for TravelByInterests (10 records)
-- ======================================
INSERT INTO travel_by_interests (id, name, slug, description, banner_image, card_image, card_description, show_on_home_page, full_section, wildlife_tour, parent_travel_by_interest, createdAt, updatedAt) VALUES
(1, 'ACTIVE AND ADVENTURE', 'active-and-adventure', 'Travelers often don’t realize the extent of India’s adventure offerings and the joys of combining India’s rich cultural landmarks with outdoor activities in some of the most stunning outdoor vistas.

May we suggest horseback riding? Gallop and canter through the desert past forts and palaces then spend your evenings in castles or luxury camps. Or do you prefer a camel safari experiencing 16th century caravan life.', 'image.jpg', 'image.jpg', 'May we suggest horseback riding? Gallop and canter through the desert past forts and palaces then spend your evenings in castles or luxury camps.', false, false, false, NULL, NOW(), NOW()),
(2, 'CULTURAL IMMERSION', 'cultural-immersion', 'Dive deep into local traditions with immersive experiences that take you beyond the tourist trails.', 'cultural-banner.jpg', 'cultural-card.jpg', 'Immerse yourself in local traditions and heritage.', true, false, false, NULL, NOW(), NOW()),
(3, 'WILDLIFE EXPLORATION', 'wildlife-exploration', 'Experience the wild side with guided safaris, bird watching, and nature treks that bring you closer to India’s diverse fauna.', 'wildlife-banner.jpg', 'wildlife-card.jpg', 'Get up close with nature.', true, false, true, NULL, NOW(), NOW()),
(4, 'LUXURY ESCAPES', 'luxury-escapes', 'Indulge in premium experiences with high-end resorts and exclusive tours tailored for the discerning traveler.', 'luxury-banner.jpg', 'luxury-card.jpg', 'Experience lavish comfort.', false, true, false, NULL, NOW(), NOW()),
(5, 'BUDGET TRAVEL', 'budget-travel', 'Explore India without breaking the bank. Discover affordable stays and local experiences with great value.', 'budget-banner.jpg', 'budget-card.jpg', 'Travel smart on a budget.', true, false, false, NULL, NOW(), NOW()),
(6, 'FAMILY FUN', 'family-fun', 'Family-friendly adventures designed to engage all ages with interactive experiences and safe environments.', 'family-banner.jpg', 'family-card.jpg', 'Fun for the whole family.', false, false, false, NULL, NOW(), NOW()),
(7, 'ROMANTIC GETAWAYS', 'romantic-getaways', 'Plan the perfect romantic escape with intimate experiences, scenic views, and cozy accommodations for couples.', 'romantic-banner.jpg', 'romantic-card.jpg', 'Romance in every detail.', true, true, false, NULL, NOW(), NOW()),
(8, 'SOLO JOURNEYS', 'solo-journeys', 'Empowering solo travelers with experiences that inspire independence and self-discovery in breathtaking locations.', 'solo-banner.jpg', 'solo-card.jpg', 'Explore on your own terms.', false, false, false, NULL, NOW(), NOW()),
(9, 'SPIRITUAL RETREATS', 'spiritual-retreats', 'Find inner peace with retreats that focus on mindfulness, meditation, and spiritual healing in serene settings.', 'spiritual-banner.jpg', 'spiritual-card.jpg', 'A journey for the soul.', true, false, false, NULL, NOW(), NOW()),
(10, 'GASTRONOMIC TOURS', 'gastronomic-tours', 'Savor the flavors of India with culinary tours that take you to local markets, traditional kitchens, and gourmet restaurants.', 'gastronomic-banner.jpg', 'gastronomic-card.jpg', 'Delight in local cuisines.', true, false, false, NULL, NOW(), NOW());

-- ======================================
-- Seeder for Destinations (10 records)
-- ======================================
INSERT INTO destinations (id, name, slug, description, banner_image, card_image, parent_destination, createdAt, updatedAt) VALUES
(1, 'BHUTAN', 'bhutan', 'Bhutan is one of the smallest countries in the world, yet its cultural diversity and richness are profound. Emphasis is laid on preserving its unique heritage.', 'image.jpg', 'image.jpg', NULL, NOW(), NOW()),
(2, 'NEPAL', 'nepal', 'Nepal offers a mix of rugged mountain landscapes and vibrant cultural heritage. Trek through the Himalayas and explore ancient temples.', 'nepal-banner.jpg', 'nepal-card.jpg', NULL, NOW(), NOW()),
(3, 'SIKKIM', 'sikkim', 'Known for its stunning mountain vistas and serene monasteries, Sikkim is a hidden gem in the Eastern Himalayas.', 'sikkim-banner.jpg', 'sikkim-card.jpg', 2, NOW(), NOW()),
(4, 'TIBET', 'tibet', 'Tibet offers a mystical journey with its unique blend of spiritual traditions and breathtaking high-altitude landscapes.', 'tibet-banner.jpg', 'tibet-card.jpg', NULL, NOW(), NOW()),
(5, 'MAHARASHTRA', 'maharashtra', 'Maharashtra is home to bustling cities, ancient forts, and diverse cultural experiences that span centuries.', 'maharashtra-banner.jpg', 'maharashtra-card.jpg', NULL, NOW(), NOW()),
(6, 'GOA', 'goa', 'Known for its beautiful beaches and vibrant nightlife, Goa is a top destination for relaxation and fun.', 'goa-banner.jpg', 'goa-card.jpg', 5, NOW(), NOW()),
(7, 'KERALA', 'kerala', 'Kerala is famed for its backwaters, lush greenery, and traditional arts, offering a peaceful retreat from urban life.', 'kerala-banner.jpg', 'kerala-card.jpg', NULL, NOW(), NOW()),
(8, 'RAJASTHAN', 'rajasthan', 'A land of majestic forts and palaces, Rajasthan tells stories of valor, romance, and rich traditions.', 'rajasthan-banner.jpg', 'rajasthan-card.jpg', NULL, NOW(), NOW()),
(9, 'HIMACHAL PRADESH', 'himachal-pradesh', 'Himachal Pradesh offers scenic mountain views, cool retreats, and picturesque hill stations.', 'himachal-banner.jpg', 'himachal-card.jpg', NULL, NOW(), NOW()),
(10, 'UTTARAKHAND', 'uttarakhand', 'Uttarakhand is a spiritual haven with holy rivers, serene temples, and trekking opportunities in the Himalayas.', 'uttarakhand-banner.jpg', 'uttarakhand-card.jpg', NULL, NOW(), NOW());

-- ======================================
-- Seeder for TypeOfHolidays (10 records)
-- ======================================
INSERT INTO type_of_holidays (id, name, slug, description, image, parent_type_of_holiday, createdAt, updatedAt) VALUES
(1, 'Activity and Adventure', 'activity-adventure', 'Engage in thrilling outdoor adventures and adrenaline-pumping experiences.', 'image.jpg', NULL, NOW(), NOW()),
(2, 'Cultural Exploration', 'cultural-exploration', 'Immerse yourself in local traditions and explore historical landmarks.', 'cultural.jpg', NULL, NOW(), NOW()),
(3, 'Heritage Tours', 'heritage-tours', 'Discover ancient monuments and learn about the rich heritage of the region.', 'heritage.jpg', NULL, NOW(), NOW()),
(4, 'Wildlife Safaris', 'wildlife-safaris', 'Experience close encounters with nature and explore exotic wildlife in their natural habitats.', 'wildlife.jpg', NULL, NOW(), NOW()),
(5, 'Luxury Retreats', 'luxury-retreats', 'Indulge in premium stays and exclusive experiences that offer utmost comfort and style.', 'luxury.jpg', NULL, NOW(), NOW()),
(6, 'Budget Holidays', 'budget-holidays', 'Travel affordably without compromising on quality, with options that cater to every budget.', 'budget.jpg', NULL, NOW(), NOW()),
(7, 'Family Vacations', 'family-vacations', 'Enjoy destinations and experiences perfect for family bonding and fun.', 'family.jpg', NULL, NOW(), NOW()),
(8, 'Romantic Getaways', 'romantic-getaways', 'Plan intimate escapes designed for couples looking for a memorable experience.', 'romantic.jpg', NULL, NOW(), NOW()),
(9, 'Solo Adventures', 'solo-adventures', 'Tailored experiences for the independent traveler seeking self-discovery and exploration.', 'solo.jpg', NULL, NOW(), NOW()),
(10, 'Spiritual Journeys', 'spiritual-journeys', 'Embark on transformative journeys that focus on mindfulness, meditation, and inner peace.', 'spiritual.jpg', NULL, NOW(), NOW());

-- ======================================
-- Seeder for Hotels (10 records)
-- ======================================
INSERT INTO hotels (id, name, slug, description, banner_image, hotel_city, card_image, card_description, parent_hotel, createdAt, updatedAt) VALUES
(1, 'Ahilya by the Sea, Goa', 'ahilya-by-the-sea', 'Tucked away in a quiet corner of Dolphin Bay, Ahilya by the Sea is a serene and private escape. The property’s nine tastefully decorated rooms are spread across three independent villas and enjoy two beautiful swimming pools. The Ahilya Experience is known for its excellent cuisine featuring Goan, Italian, and French influences.', 'image.jpg', 'Goa', 'image.jpg', 'A serene escape in Goa.', NULL, NOW(), NOW()),
(2, 'The Mountain View, Manali', 'the-mountain-view', 'Nestled in the mountains, The Mountain View offers breathtaking panoramas and cozy accommodations. Enjoy crisp air and a retreat amidst nature.', 'mountain-banner.jpg', 'Manali', 'mountain-card.jpg', 'Tranquility in the hills.', NULL, NOW(), NOW()),
(3, 'City Lights Inn, Mumbai', 'city-lights-inn', 'Located in the heart of Mumbai, City Lights Inn provides modern amenities combined with local charm, ideal for both business and leisure travelers.', 'city-banner.jpg', 'Mumbai', 'city-card.jpg', 'Vibrant city living.', NULL, NOW(), NOW()),
(4, 'Desert Oasis, Jaisalmer', 'desert-oasis', 'Experience the magic of the desert at Desert Oasis. Enjoy camel safaris and traditional Rajasthani hospitality under a starlit sky.', 'desert-banner.jpg', 'Jaisalmer', 'desert-card.jpg', 'A mesmerizing desert escape.', NULL, NOW(), NOW()),
(5, 'Seaside Serenity, Pondicherry', 'seaside-serenity', 'Seaside Serenity offers a blend of coastal charm and modern comforts. Enjoy peaceful ocean views and a refreshing retreat.', 'seaside-banner.jpg', 'Pondicherry', 'seaside-card.jpg', 'A coastal haven for relaxation.', NULL, NOW(), NOW()),
(6, 'Forest Haven, Coorg', 'forest-haven', 'Set amidst lush greenery, Forest Haven in Coorg offers an escape into nature with cozy cottages and panoramic views, perfect for nature lovers.', 'forest-banner.jpg', 'Coorg', 'forest-card.jpg', 'Reconnect with nature in Coorg.', NULL, NOW(), NOW()),
(7, 'Lakefront Lodge, Udaipur', 'lakefront-lodge', 'Enjoy the serene beauty of Udaipur at Lakefront Lodge, where every room offers a picturesque view of the lake and historic palaces.', 'lakefront-banner.jpg', 'Udaipur', 'lakefront-card.jpg', 'Luxury by the lake.', NULL, NOW(), NOW()),
(8, 'Urban Retreat, Bangalore', 'urban-retreat', 'Urban Retreat in Bangalore blends modern amenities with a calm ambiance, offering a perfect balance of city life and relaxation.', 'urban-banner.jpg', 'Bangalore', 'urban-card.jpg', 'A calm oasis in the city.', NULL, NOW(), NOW()),
(9, 'Heritage Hotel, Delhi', 'heritage-hotel-delhi', 'Step into history at Heritage Hotel, Delhi, where old-world charm meets modern luxury. Explore the rich cultural tapestry from this historic landmark.', 'heritage-banner.jpg', 'Delhi', 'heritage-card.jpg', 'Experience timeless elegance.', NULL, NOW(), NOW()),
(10, 'Royal Residency, Jaipur', 'royal-residency', 'Experience regal hospitality at Royal Residency in Jaipur, where every detail is designed for a majestic stay with traditional Rajasthani decor and impeccable service.', 'royal-banner.jpg', 'Jaipur', 'royal-card.jpg', 'Live like royalty in Jaipur.', NULL, NOW(), NOW());

-- ======================================
-- Seeder for HotelPhotoGalleries (at least 10 records)
-- ======================================
INSERT INTO hotel_photo_galleries (hotel_id, image, createdAt, updatedAt) VALUES
(1, 'ahilya-photo1.jpg', NOW(), NOW()),
(1, 'ahilya-photo2.jpg', NOW(), NOW()),
(2, 'mountain-view-photo1.jpg', NOW(), NOW()),
(3, 'city-lights-photo1.jpg', NOW(), NOW()),
(4, 'desert-oasis-photo1.jpg', NOW(), NOW()),
(5, 'seaside-serenity-photo1.jpg', NOW(), NOW()),
(6, 'forest-haven-photo1.jpg', NOW(), NOW()),
(7, 'lakefront-lodge-photo1.jpg', NOW(), NOW()),
(8, 'urban-retreat-photo1.jpg', NOW(), NOW()),
(9, 'heritage-hotel-photo1.jpg', NOW(), NOW()),
(10, 'royal-residency-photo1.jpg', NOW(), NOW());

-- ======================================
-- Seeder for HotelDestinations (Join Table, at least 10 records)
-- ======================================
INSERT INTO hotel_destinations (hotel_id, destination_id, createdAt, updatedAt) VALUES
(1, 1, NOW(), NOW()),
(2, 2, NOW(), NOW()),
(3, 3, NOW(), NOW()),
(4, 4, NOW(), NOW()),
(5, 5, NOW(), NOW()),
(6, 6, NOW(), NOW()),
(7, 7, NOW(), NOW()),
(8, 8, NOW(), NOW()),
(9, 9, NOW(), NOW()),
(10, 10, NOW(), NOW()),
(1, 2, NOW(), NOW()),
(2, 3, NOW(), NOW());
