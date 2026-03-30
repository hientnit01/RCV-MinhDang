import React, { useState, useEffect } from 'react';

// Kho 121 câu hỏi
const questionsDatabase = [
  {
    id: 1,
    topic: 'Văn học',
    question:
      "Trong bài thơ 'Ước mơ của Tý', bạn Tý đã ước mơ lớn lên làm nghề gì?",
    image: '💭',
    options: [
      { text: 'Công nhân', emoji: '👷' },
      { text: 'Cảnh sát', emoji: '👮' },
      { text: 'Bác sĩ', emoji: '👨‍⚕️' },
    ],
    correctIndex: 1,
  },
  {
    id: 2,
    topic: 'Văn học',
    question: "Ai đã thổi bay nhà của heo con trong truyện 'Ba chú heo con'?",
    image: '🐷',
    options: [
      { text: 'Sói', emoji: '🐺' },
      { text: 'Cáo', emoji: '🦊' },
      { text: 'Hổ', emoji: '🐯' },
    ],
    correctIndex: 0,
  },
  {
    id: 3,
    topic: 'Văn học',
    question:
      "Điền từ: 'Một đàn kiến nhỏ / Chạy ngược chạy xuôi / Chẳng ra hàng một / Chẳng thành ....'?",
    image: '🐜',
    options: [
      { text: 'Hàng một', emoji: '1️⃣' },
      { text: 'Hàng đôi', emoji: '2️⃣' },
      { text: 'Hàng ba', emoji: '3️⃣' },
    ],
    correctIndex: 1,
  },
  {
    id: 4,
    topic: 'Văn học',
    question:
      "Trong bài thơ 'Nắng bốn mùa', nắng của mùa hè được miêu tả như thế nào?",
    image: '☀️',
    options: [
      { text: 'Dịu dàng', emoji: '😌' },
      { text: 'Hung hăng, giận dữ', emoji: '😡' },
      { text: 'Vàng hoe', emoji: '🟡' },
    ],
    correctIndex: 1,
  },
  {
    id: 5,
    topic: 'Văn học',
    question: "Trong truyện 'Ba cô gái', chị Hai bị biến thành con gì?",
    image: '👧',
    options: [
      { text: 'Con ong', emoji: '🐝' },
      { text: 'Con nhện', emoji: '🕷️' },
      { text: 'Con muỗi', emoji: '🦟' },
    ],
    correctIndex: 1,
  },
  {
    id: 6,
    topic: 'Văn học',
    question:
      "Trong truyện 'Sự tích Hồ Gươm' ai là người cho Lê Lợi mượn gươm thần?",
    image: '🗡️',
    options: [
      { text: 'Thần kim quy', emoji: '🐢' },
      { text: 'Sơn tinh', emoji: '⛰️' },
      { text: 'Long Quân', emoji: '🐉' },
    ],
    correctIndex: 0,
  },
  {
    id: 7,
    topic: 'Văn học',
    question: "Trong truyện 'Dê con nhanh trí' có những nhân vật nào?",
    image: '🐐',
    options: [
      { text: 'Dê mẹ, dê con, bác gấu', emoji: '🐻' },
      { text: 'Dê mẹ, dê con, chó sói', emoji: '🐺' },
      { text: 'Dê mẹ, dê con, cáo', emoji: '🦊' },
    ],
    correctIndex: 1,
  },
  {
    id: 8,
    topic: 'Văn học',
    question:
      "Trong truyện 'Cáo, thỏ, gà trống' ai đã đuổi được cáo đòi lại nhà cho thỏ?",
    image: '🐰',
    options: [
      { text: 'Bầy chó', emoji: '🐕' },
      { text: 'Bác gấu', emoji: '🐻' },
      { text: 'Gà trống', emoji: '🐓' },
    ],
    correctIndex: 2,
  },
  {
    id: 9,
    topic: 'Văn học',
    question: "Trong câu chuyện 'Ba cô gái', ai là người con hiếu thảo nhất?",
    image: '👵',
    options: [
      { text: 'Cô chị cả', emoji: '👱‍♀️' },
      { text: 'Cô chị hai', emoji: '👩' },
      { text: 'Cô em út', emoji: '👧' },
    ],
    correctIndex: 2,
  },
  {
    id: 10,
    topic: 'Văn học',
    question:
      "Câu thơ: 'Này chú gà nâu, cãi nhau gì thế...' ở trong bài thơ nào?",
    image: '🐔',
    options: [
      { text: 'Tình bạn', emoji: '🤝' },
      { text: 'Giữa vòng gió thơm', emoji: '🌬️' },
      { text: 'Vòng quay luân chuyển', emoji: '🔄' },
    ],
    correctIndex: 0,
  },
  {
    id: 11,
    topic: 'Văn học',
    question:
      "Điền từ: 'Nhà em treo ảnh Bác Hồ / Bên trên là một ....... đỏ tươi'?",
    image: '🖼️',
    options: [
      { text: 'Lá cờ', emoji: '🇻🇳' },
      { text: 'Ảnh Bác', emoji: '👴' },
      { text: 'Bông hoa', emoji: '🌺' },
    ],
    correctIndex: 0,
  },
  {
    id: 12,
    topic: 'Văn học',
    question: "Trong truyện 'Ba chú heo con', nhà nào chắc chắn nhất?",
    image: '🏠',
    options: [
      { text: 'Nhà bằng gỗ', emoji: '🪵' },
      { text: 'Nhà bằng gạch', emoji: '🧱' },
      { text: 'Nhà bằng rơm', emoji: '🌾' },
    ],
    correctIndex: 1,
  },
  {
    id: 13,
    topic: 'Văn học',
    question: "Con vật nào thắng trong truyện 'Thỏ và Rùa'?",
    image: '🏁',
    options: [
      { text: 'Thỏ', emoji: '🐇' },
      { text: 'Cả hai', emoji: '🤝' },
      { text: 'Rùa', emoji: '🐢' },
    ],
    correctIndex: 2,
  },
  {
    id: 14,
    topic: 'Văn học',
    question: 'Gióng đã bảo sứ giả đúc những gì để đi đánh giặc?',
    image: '🐎',
    options: [
      { text: 'Một chiếc đũa thần', emoji: '🥢' },
      { text: 'Ngựa sắt, gậy sắt, áo giáp sắt', emoji: '⚔️' },
      { text: 'Ngựa thần, gậy thần', emoji: '✨' },
    ],
    correctIndex: 1,
  },
  {
    id: 15,
    topic: 'Văn học',
    question: "Trong truyện 'Tấm Cám' ai đã giúp Tấm nhiều lần?",
    image: '🧺',
    options: [
      { text: 'Ông Bụt', emoji: '🧙‍♂️' },
      { text: 'Bà Tiên', emoji: '🧚‍♀️' },
      { text: 'Cô Tiên', emoji: '👸' },
    ],
    correctIndex: 0,
  },
  {
    id: 16,
    topic: 'Văn học',
    question:
      "Trong truyện 'Cá chép con' con vật nào cần phải lột xác để lớn lên?",
    image: '🐟',
    options: [
      { text: 'Cá chép', emoji: '🐠' },
      { text: 'Ốc vặn', emoji: '🐌' },
      { text: 'Con cua', emoji: '🦀' },
    ],
    correctIndex: 2,
  },
  {
    id: 17,
    topic: 'Văn học',
    question: "Trong bài thơ 'Mùa hạ tuyệt vời' có nhắc đến loài hoa nào?",
    image: '🌸',
    options: [
      { text: 'Hoa phượng, hoa hồng', emoji: '🌹' },
      { text: 'Hoa phượng, bằng lăng', emoji: '🌺' },
      { text: 'Bằng lăng, hoa cúc', emoji: '🌼' },
    ],
    correctIndex: 1,
  },
  {
    id: 18,
    topic: 'Văn học',
    question: "Trong bài thơ 'Lời bé' mẹ của các bạn nhỏ làm nghề gì?",
    image: '👩‍👧',
    options: [
      { text: 'Y tá', emoji: '👩‍⚕️' },
      { text: 'Giáo viên', emoji: '👩‍🏫' },
      { text: 'Công nhân', emoji: '👷‍♀️' },
    ],
    correctIndex: 0,
  },
  {
    id: 19,
    topic: 'Chữ cái',
    question: 'Chữ m in thường gồm những nét gì?',
    image: 'Ⓜ️',
    options: [
      { text: '1 thẳng, 1 móc ngược', emoji: '➖' },
      { text: '1 thẳng, 2 móc xuôi', emoji: '〽️' },
      { text: '1 thẳng, 1 móc xuôi', emoji: '〰️' },
    ],
    correctIndex: 1,
  },
  {
    id: 20,
    topic: 'Chữ cái',
    question: 'Sừng sững đứng thẳng một mình / Đọc lên uốn lưỡi đố là chữ chi?',
    image: '🗣️',
    options: [
      { text: 'Chữ l (Lờ)', emoji: 'L' },
      { text: 'Chữ t (Tờ)', emoji: 'T' },
      { text: 'Chữ i (Ngắn)', emoji: 'I' },
    ],
    correctIndex: 0,
  },
  {
    id: 21,
    topic: 'Chữ cái',
    question: 'Là một nét thẳng / Có dấu chấm ở trên / Chữ tên là chữ gì?',
    image: '✍️',
    options: [
      { text: 'Chữ l', emoji: 'L' },
      { text: 'Chữ t', emoji: 'T' },
      { text: 'Chữ i', emoji: 'ℹ️' },
    ],
    correctIndex: 2,
  },
  {
    id: 22,
    topic: 'Chữ cái',
    question: 'Tôi là một nét thẳng / Thêm nét ngang ở trên / Chữ gì đấy nhỉ?',
    image: '➕',
    options: [
      { text: 'Chữ l', emoji: 'L' },
      { text: 'Chữ t', emoji: '✝️' },
      { text: 'Chữ i', emoji: 'I' },
    ],
    correctIndex: 1,
  },
  {
    id: 23,
    topic: 'Chữ cái',
    question: 'O tròn như quả trứng gà / Thêm râu vào nữa đọc ra chữ gì?',
    image: '🥚',
    options: [
      { text: 'Chữ o', emoji: '⭕' },
      { text: 'Chữ ơ', emoji: '🎀' },
      { text: 'Chữ ô', emoji: '☂️' },
    ],
    correctIndex: 1,
  },
  {
    id: 24,
    topic: 'Chữ cái',
    question: "Chữ cái 'h' có trong từ nào sau đây?",
    image: '🔎',
    options: [
      { text: 'Loa kèn', emoji: '🎺' },
      { text: 'Cúc trắng', emoji: '🌼' },
      { text: 'Hồng đỏ', emoji: '🌹' },
    ],
    correctIndex: 2,
  },
  {
    id: 25,
    topic: 'Chữ cái',
    question: 'Chữ n in thường gồm những nét gì?',
    image: 'N',
    options: [
      { text: '1 thẳng, 1 móc ngược', emoji: '⤴️' },
      { text: '1 thẳng, 2 móc xuôi', emoji: '〽️' },
      { text: '1 thẳng, 1 móc xuôi', emoji: '⤵️' },
    ],
    correctIndex: 2,
  },
  {
    id: 26,
    topic: 'Chữ cái',
    question: 'Nét tròn em gọi chữ o, khuyết đi 1 nửa sẽ cho chữ gì?',
    image: '🌙',
    options: [
      { text: 'Chữ o', emoji: 'O' },
      { text: 'Chữ c', emoji: 'C' },
      { text: 'Chữ n', emoji: 'N' },
    ],
    correctIndex: 1,
  },
  {
    id: 27,
    topic: 'Chữ cái',
    question: 'Chữ u in thường gồm những nét gì?',
    image: 'U',
    options: [
      { text: '1 móc ngược, 1 sổ thẳng', emoji: '🧲' },
      { text: '1 thẳng, 2 móc xuôi', emoji: '〽️' },
      { text: '1 thẳng, 1 móc xuôi', emoji: '〰️' },
    ],
    correctIndex: 0,
  },
  {
    id: 28,
    topic: 'Âm nhạc',
    question: "Bài hát 'Cháu yêu cô chú công nhân' nói đến nghề nào?",
    image: '🎶',
    options: [
      { text: 'Nông dân', emoji: '🌾' },
      { text: 'Công nhân', emoji: '👷' },
      { text: 'Cảnh sát', emoji: '👮' },
    ],
    correctIndex: 1,
  },
  {
    id: 29,
    topic: 'Âm nhạc',
    question: 'Khi hát chúng ta phải sử dụng bộ phận nào?',
    image: '🎤',
    options: [
      { text: 'Tay', emoji: '🖐️' },
      { text: 'Chân', emoji: '🦶' },
      { text: 'Miệng', emoji: '👄' },
    ],
    correctIndex: 2,
  },
  {
    id: 30,
    topic: 'Âm nhạc',
    question: "Bài hát 'Màu hoa' có nhắc tới những màu hoa nào?",
    image: '💐',
    options: [
      { text: 'Tím, hồng', emoji: '🩷' },
      { text: 'Đỏ, cam', emoji: '🟧' },
      { text: 'Tím, đỏ, vàng', emoji: '🎨' },
    ],
    correctIndex: 2,
  },
  {
    id: 31,
    topic: 'Âm nhạc',
    question: 'Nhạc cụ nào dùng để gõ?',
    image: '🎵',
    options: [
      { text: 'Sáo', emoji: '🪈' },
      { text: 'Trống', emoji: '🥁' },
      { text: 'Đàn', emoji: '🎸' },
    ],
    correctIndex: 1,
  },
  {
    id: 32,
    topic: 'Âm nhạc',
    question: 'Nhạc cụ nào có dây?',
    image: '🎼',
    options: [
      { text: 'Đàn', emoji: '🎸' },
      { text: 'Trống', emoji: '🥁' },
      { text: 'Chuông', emoji: '🔔' },
    ],
    correctIndex: 0,
  },
  {
    id: 33,
    topic: 'Âm nhạc',
    question: "Trong bài 'Trời nắng, trời mưa' đã nhắc tới con vật nào?",
    image: '🌧️',
    options: [
      { text: 'Con khỉ', emoji: '🐒' },
      { text: 'Con bướm', emoji: '🦋' },
      { text: 'Con thỏ', emoji: '🐰' },
    ],
    correctIndex: 2,
  },
  {
    id: 34,
    topic: 'Âm nhạc',
    question: "Trong bài 'Gác trăng' đã nhắc tới ai là người đứng gác?",
    image: '🌝',
    options: [
      { text: 'Chú công an', emoji: '👮‍♂️' },
      { text: 'Chú bộ đội', emoji: '💂‍♂️' },
      { text: 'Bạn nhỏ', emoji: '👦' },
    ],
    correctIndex: 1,
  },
  {
    id: 35,
    topic: 'Âm nhạc',
    question:
      "Trong bài hát 'Bàn tay cô giáo', bàn tay cô giáo đã làm gì cho em?",
    image: '👐',
    options: [
      { text: 'Tết tóc, dạy múa', emoji: '💃' },
      { text: 'Buộc tóc, pha nước', emoji: '🫖' },
      { text: 'Tết tóc, vá áo', emoji: '👚' },
    ],
    correctIndex: 2,
  },
  {
    id: 36,
    topic: 'Âm nhạc',
    question: 'Khi hát con nên thể hiện cảm xúc gì trên khuôn mặt?',
    image: '🎭',
    options: [
      { text: 'Buồn bã', emoji: '😢' },
      { text: 'Tươi cười', emoji: '😊' },
      { text: 'Tức giận', emoji: '😡' },
    ],
    correctIndex: 1,
  },
  {
    id: 37,
    topic: 'Tạo hình',
    question: 'Lấy màu Đỏ pha với màu Vàng sẽ ra màu gì?',
    image: '🎨',
    options: [
      { text: 'Màu hồng', emoji: '🩷' },
      { text: 'Màu vàng đậm', emoji: '🟨' },
      { text: 'Màu da cam', emoji: '🟧' },
    ],
    correctIndex: 2,
  },
  {
    id: 38,
    topic: 'Tạo hình',
    question: 'Lấy màu Xanh lam pha với màu Vàng sẽ ra màu gì?',
    image: '🖌️',
    options: [
      { text: 'Màu hồng', emoji: '🩷' },
      { text: 'Màu tím', emoji: '🟪' },
      { text: 'Màu xanh lá cây', emoji: '🟩' },
    ],
    correctIndex: 2,
  },
  {
    id: 39,
    topic: 'Tạo hình',
    question: 'Lấy màu Đỏ pha với màu Trắng sẽ ra màu gì?',
    image: '🎨',
    options: [
      { text: 'Màu hồng', emoji: '🩷' },
      { text: 'Màu tím', emoji: '🟪' },
      { text: 'Màu cam', emoji: '🟧' },
    ],
    correctIndex: 0,
  },
  {
    id: 40,
    topic: 'Tạo hình',
    question: 'Loại bút nào được sử dụng khi vẽ tranh bằng màu nước?',
    image: '💧',
    options: [
      { text: 'Bút sáp', emoji: '🖍️' },
      { text: 'Bút chì', emoji: '✏️' },
      { text: 'Bút lông', emoji: '🖌️' },
    ],
    correctIndex: 2,
  },
  {
    id: 41,
    topic: 'Tạo hình',
    question: 'Lấy màu Tím pha với màu Vàng sẽ được màu gì?',
    image: '🎨',
    options: [
      { text: 'Màu đỏ', emoji: '🟥' },
      { text: 'Màu nâu', emoji: '🟫' },
      { text: 'Màu xanh lá', emoji: '🟩' },
    ],
    correctIndex: 1,
  },
  {
    id: 42,
    topic: 'Tạo hình',
    question: 'Để tạo bức tranh xé dán các con cần nguyên liệu gì?',
    image: '✂️',
    options: [
      { text: 'Lá cây, kéo', emoji: '🍃' },
      { text: 'Đất nặn, dao', emoji: '🪨' },
      { text: 'Giấy màu, hồ dán', emoji: '📄' },
    ],
    correctIndex: 2,
  },
  {
    id: 43,
    topic: 'Toán',
    question: 'Hình có 3 cạnh là hình gì?',
    image: '📐',
    options: [
      { text: 'Hình chữ nhật', emoji: '▭' },
      { text: 'Hình tam giác', emoji: '△' },
      { text: 'Hình vuông', emoji: '□' },
    ],
    correctIndex: 1,
  },
  {
    id: 44,
    topic: 'Toán',
    question: 'Có 7 bông hoa, muốn có 8 bông thì con phải làm thế nào?',
    image: '🌸',
    options: [
      { text: 'Thêm 1 bông hoa', emoji: '➕1️⃣' },
      { text: 'Bớt 1 bông hoa', emoji: '➖1️⃣' },
      { text: 'Thêm 2 bông hoa', emoji: '➕2️⃣' },
    ],
    correctIndex: 0,
  },
  {
    id: 45,
    topic: 'Toán',
    question: 'Miêu tả nào sau đây đúng về khối cầu?',
    image: '⚽',
    options: [
      { text: 'Đường bao thẳng, không lăn', emoji: '🧊' },
      { text: 'Đường bao cong, lăn 2 phía', emoji: '🥫' },
      { text: 'Đường bao cong, lăn mọi phía', emoji: '🏀' },
    ],
    correctIndex: 2,
  },
  {
    id: 46,
    topic: 'Toán',
    question: 'Trong các số: 9, 3, 4, 8, 7, 6. Số lớn nhất là số nào?',
    image: '🔢',
    options: [
      { text: 'Số 8', emoji: '8️⃣' },
      { text: 'Số 9', emoji: '9️⃣' },
      { text: 'Số 6', emoji: '6️⃣' },
    ],
    correctIndex: 1,
  },
  {
    id: 47,
    topic: 'Toán',
    question: 'Trong các số: 9, 3, 4, 8, 7, 6. Số bé nhất là số nào?',
    image: '🔢',
    options: [
      { text: 'Số 3', emoji: '3️⃣' },
      { text: 'Số 5', emoji: '5️⃣' },
      { text: 'Số 6', emoji: '6️⃣' },
    ],
    correctIndex: 0,
  },
  {
    id: 48,
    topic: 'Toán',
    question:
      'Ếch nhảy lên 6 bậc thang, nhảy tiếp 3 bậc nữa. Hỏi ếch nhảy mấy bậc?',
    image: '🐸',
    options: [
      { text: '7 bậc', emoji: '7️⃣' },
      { text: '8 bậc', emoji: '8️⃣' },
      { text: '9 bậc', emoji: '9️⃣' },
    ],
    correctIndex: 2,
  },
  {
    id: 49,
    topic: 'Toán',
    question: 'Hình nào có nhiều cạnh nhất?',
    image: '📏',
    options: [
      { text: 'Hình tam giác', emoji: '△' },
      { text: 'Hình vuông', emoji: '□' },
      { text: 'Hình tròn', emoji: '◯' },
    ],
    correctIndex: 1,
  },
  {
    id: 50,
    topic: 'Toán',
    question: 'Chia một nhóm có 8 đối tượng thành 2 phần có mấy cách chia?',
    image: '🍎',
    options: [
      { text: '3 cách', emoji: '3️⃣' },
      { text: '4 cách', emoji: '4️⃣' },
      { text: '5 cách', emoji: '5️⃣' },
    ],
    correctIndex: 1,
  },
  {
    id: 51,
    topic: 'Toán',
    question:
      'Lan có 5 cái kẹo, Lan ăn mất 2 cái. Minh cho Lan 1 cái. Hỏi Lan còn mấy cái?',
    image: '🍬',
    options: [
      { text: '3 cái', emoji: '3️⃣' },
      { text: '4 cái', emoji: '4️⃣' },
      { text: '5 cái', emoji: '5️⃣' },
    ],
    correctIndex: 1,
  },
  {
    id: 52,
    topic: 'Toán',
    question: 'Hôm nay là thứ 2 vậy ngày mai là thứ mấy?',
    image: '📅',
    options: [
      { text: 'Thứ 3', emoji: '3️⃣' },
      { text: 'Thứ 4', emoji: '4️⃣' },
      { text: 'Thứ 5', emoji: '5️⃣' },
    ],
    correctIndex: 0,
  },
  {
    id: 53,
    topic: 'Toán',
    question: 'Khối vuông có mấy mặt?',
    image: '🎲',
    options: [
      { text: '5 mặt', emoji: '5️⃣' },
      { text: '6 mặt', emoji: '6️⃣' },
      { text: '7 mặt', emoji: '7️⃣' },
    ],
    correctIndex: 1,
  },
  {
    id: 54,
    topic: 'Toán',
    question: 'Kim dài chỉ số 12, kim ngắn chỉ số 3 là mấy giờ?',
    image: '🕒',
    options: [
      { text: '3 giờ', emoji: '3️⃣' },
      { text: '6 giờ', emoji: '6️⃣' },
      { text: '12 giờ', emoji: '1️⃣2️⃣' },
    ],
    correctIndex: 0,
  },
  {
    id: 55,
    topic: 'Toán',
    question: 'Chia một nhóm có 9 đối tượng thành 2 phần có mấy cách chia?',
    image: '🍓',
    options: [
      { text: '3 cách', emoji: '3️⃣' },
      { text: '5 cách', emoji: '5️⃣' },
      { text: '4 cách', emoji: '4️⃣' },
    ],
    correctIndex: 2,
  },
  {
    id: 56,
    topic: 'Toán',
    question: 'Miêu tả nào sau đây đúng về khối trụ?',
    image: '🥫',
    options: [
      { text: 'Bao cong, 2 mặt phẳng, lăn 2 phía', emoji: '🔄' },
      { text: 'Bao cong, lăn mọi phía', emoji: '⚽' },
      { text: 'Bao thẳng, không lăn được', emoji: '🧊' },
    ],
    correctIndex: 0,
  },
  {
    id: 57,
    topic: 'Toán',
    question: 'Hôm qua là thứ 2, ngày mai là thứ mấy?',
    image: '🗓️',
    options: [
      { text: 'Thứ 3', emoji: '3️⃣' },
      { text: 'Thứ 4', emoji: '4️⃣' },
      { text: 'Thứ 5', emoji: '5️⃣' },
    ],
    correctIndex: 1,
  },
  {
    id: 58,
    topic: 'Khám phá',
    question:
      'Biển báo hình tròn đỏ, vạch ngang màu trắng ở giữa là biển báo gì?',
    image: '⛔',
    options: [
      { text: 'Cấm đi ngược chiều', emoji: '🚫' },
      { text: 'Cấm rẽ trái', emoji: '🚷' },
      { text: 'Cấm rẽ phải', emoji: '🛑' },
    ],
    correctIndex: 0,
  },
  {
    id: 59,
    topic: 'Khám phá',
    question: 'Trường con đang học trong hội thi có tên là trường gì?',
    image: '🏫',
    options: [
      { text: 'Trường Đông Ngạc B', emoji: '🏫' },
      { text: 'Trường Mầm non Nhật Tảo', emoji: '🌻' },
      { text: 'Trường Đông Ngạc A', emoji: '🏫' },
    ],
    correctIndex: 1,
  },
  {
    id: 60,
    topic: 'Khám phá',
    question:
      'Được đan từ những nan tre... Hôm nào trời nắng nóng nhiều, có tôi có gió về?',
    image: '🎐',
    options: [
      { text: 'Quạt nan', emoji: '🪭' },
      { text: 'Quạt trần', emoji: '🚁' },
      { text: 'Quạt bàn', emoji: '💨' },
    ],
    correctIndex: 0,
  },
  {
    id: 61,
    topic: 'Khám phá',
    question: 'Một năm có mấy mùa?',
    image: '🌍',
    options: [
      { text: '2 mùa', emoji: '2️⃣' },
      { text: '3 mùa', emoji: '3️⃣' },
      { text: '4 mùa', emoji: '4️⃣' },
    ],
    correctIndex: 2,
  },
  {
    id: 62,
    topic: 'Khám phá',
    question: 'Nước tự nhiên có màu gì?',
    image: '💧',
    options: [
      { text: 'Màu đỏ', emoji: '🔴' },
      { text: 'Không màu', emoji: '⚪' },
      { text: 'Màu vàng', emoji: '🟡' },
    ],
    correctIndex: 1,
  },
  {
    id: 63,
    topic: 'Khám phá',
    question: 'Nhóm thực phẩm nào giàu chất đạm?',
    image: '🥘',
    options: [
      { text: 'Gạo, ngô, khoai', emoji: '🍠' },
      { text: 'Thịt, cá, trứng, tôm', emoji: '🍤' },
      { text: 'Rau, củ, quả', emoji: '🥦' },
    ],
    correctIndex: 1,
  },
  {
    id: 64,
    topic: 'Khám phá',
    question: 'Hàm răng của trẻ em khi chưa thay răng gọi là gì?',
    image: '🦷',
    options: [
      { text: 'Răng sâu', emoji: '🪲' },
      { text: 'Răng sữa', emoji: '🥛' },
      { text: 'Răng vĩnh viễn', emoji: '💎' },
    ],
    correctIndex: 1,
  },
  {
    id: 65,
    topic: 'Khám phá',
    question: 'Khi khát nước, con nên uống gì tốt nhất?',
    image: '👅',
    options: [
      { text: 'Uống sữa', emoji: '🥛' },
      { text: 'Nước lọc', emoji: '🚰' },
      { text: 'Nước ngọt', emoji: '🥤' },
    ],
    correctIndex: 1,
  },
  {
    id: 66,
    topic: 'Khám phá',
    question: 'Con gì vừa sống dưới nước vừa sống trên cạn?',
    image: '🌊',
    options: [
      { text: 'Con Ếch', emoji: '🐸' },
      { text: 'Con chuồn chuồn', emoji: '🦋' },
      { text: 'Con nòng nọc', emoji: '🐟' },
    ],
    correctIndex: 0,
  },
  {
    id: 67,
    topic: 'Khám phá',
    question: 'Thư viện là nơi để mọi người vào làm gì?',
    image: '📚',
    options: [
      { text: 'Đọc sách', emoji: '📖' },
      { text: 'Xem ca nhạc', emoji: '🎤' },
      { text: 'Chơi vận động', emoji: '🏃' },
    ],
    correctIndex: 0,
  },
  {
    id: 68,
    topic: 'Khám phá',
    question: 'Bác Hồ sinh vào ngày tháng nào?',
    image: '🎂',
    options: [
      { text: '17/5', emoji: '1️⃣7️⃣' },
      { text: '18/5', emoji: '1️⃣8️⃣' },
      { text: '19/5', emoji: '1️⃣9️⃣' },
    ],
    correctIndex: 2,
  },
  {
    id: 69,
    topic: 'Khám phá',
    question: 'Bản đồ Việt Nam có hình chữ gì?',
    image: '🗺️',
    options: [
      { text: 'Chữ U', emoji: 'U' },
      { text: 'Chữ D', emoji: 'D' },
      { text: 'Chữ S', emoji: 'S' },
    ],
    correctIndex: 2,
  },
  {
    id: 70,
    topic: 'Khám phá',
    question:
      'Hòn gì bằng đất nặn ra / Xếp vào lò lửa nung... / Để xây cửa nhà?',
    image: '🔥',
    options: [
      { text: 'Hòn bi', emoji: '🎱' },
      { text: 'Hòn gạch', emoji: '🧱' },
      { text: 'Hòn than', emoji: '🪨' },
    ],
    correctIndex: 1,
  },
  {
    id: 71,
    topic: 'Khám phá',
    question: 'Người sinh ra Bố được gọi là gì?',
    image: '👨‍👦',
    options: [
      { text: 'Ông bà ngoại', emoji: '🏡' },
      { text: 'Ông bà', emoji: '👵' },
      { text: 'Ông bà nội', emoji: '👴' },
    ],
    correctIndex: 2,
  },
  {
    id: 72,
    topic: 'Khám phá',
    question: 'Trường mầm non Nhật Tảo thuộc phường nào của Hà Nội?',
    image: '📍',
    options: [
      { text: 'Phường Đông Ngạc', emoji: '🏘️' },
      { text: 'Phường Tây Hồ', emoji: '🌊' },
      { text: 'Phường Phú Thượng', emoji: '🌸' },
    ],
    correctIndex: 0,
  },
  {
    id: 73,
    topic: 'Khám phá',
    question: 'Khi có gió to, sấm chớp hiện tượng gì sắp xảy ra?',
    image: '🌩️',
    options: [
      { text: 'Mưa phùn', emoji: '🌦️' },
      { text: 'Cầu vồng', emoji: '🌈' },
      { text: 'Mưa rào', emoji: '⛈️' },
    ],
    correctIndex: 2,
  },
  {
    id: 74,
    topic: 'Khám phá',
    question: 'Cầu Thăng Long bắc qua con sông nào?',
    image: '🌉',
    options: [
      { text: 'Sông Nhuệ', emoji: '🏞️' },
      { text: 'Sông Hồng', emoji: '🌊' },
      { text: 'Sông Đà', emoji: '🛶' },
    ],
    correctIndex: 1,
  },
  {
    id: 75,
    topic: 'Khám phá',
    question:
      'Tàu thủy, thuyền buồm, ca nô là phương tiện giao thông đường nào?',
    image: '🛥️',
    options: [
      { text: 'Đường bộ', emoji: '🛣️' },
      { text: 'Đường thủy', emoji: '⛴️' },
      { text: 'Đường không', emoji: '✈️' },
    ],
    correctIndex: 1,
  },
  {
    id: 76,
    topic: 'Khám phá',
    question: 'Thành phố nào là thủ đô của nước Việt Nam?',
    image: '🇻🇳',
    options: [
      { text: 'Hải Phòng', emoji: '🚢' },
      { text: 'Hồ Chí Minh', emoji: '🏙️' },
      { text: 'Hà Nội', emoji: '🐢' },
    ],
    correctIndex: 2,
  },
  {
    id: 77,
    topic: 'Khám phá',
    question: 'Con cua di chuyển như thế nào?',
    image: '🦀',
    options: [
      { text: 'Bò ngang', emoji: '↔️' },
      { text: 'Bò giật lùi', emoji: '↩️' },
      { text: 'Bò thẳng', emoji: '⬆️' },
    ],
    correctIndex: 0,
  },
  {
    id: 78,
    topic: 'Khám phá',
    question: 'Đang chơi công viên bỗng mưa to sấm sét. Con nên làm gì?',
    image: '⛈️',
    options: [
      { text: 'Trú dưới gốc cây', emoji: '🌳' },
      { text: 'Tìm nhà, mái hiên', emoji: '🏠' },
      { text: 'Chơi tiếp', emoji: '🏃' },
    ],
    correctIndex: 1,
  },
  {
    id: 79,
    topic: 'Khám phá',
    question: 'Đường gì mà có đường ray / Xình xịch tàu chạy đêm ngày bạn ơi?',
    image: '🛤️',
    options: [
      { text: 'Đường bộ', emoji: '🛣️' },
      { text: 'Đường thủy', emoji: '🛥️' },
      { text: 'Đường sắt', emoji: '🚂' },
    ],
    correctIndex: 2,
  },
  {
    id: 80,
    topic: 'Khám phá',
    question: 'Cây rau bắp cải thuộc nhóm rau nào?',
    image: '🥬',
    options: [
      { text: 'Rau ăn quả', emoji: '🍅' },
      { text: 'Rau ăn củ', emoji: '🥕' },
      { text: 'Rau ăn lá', emoji: '🥬' },
    ],
    correctIndex: 2,
  },
  {
    id: 81,
    topic: 'Khám phá',
    question: 'Củ nào cung cấp nhiều Vitamin A cho mắt sáng?',
    image: '👀',
    options: [
      { text: 'Khoai tây', emoji: '🥔' },
      { text: 'Cà rốt', emoji: '🥕' },
      { text: 'Khoai lang', emoji: '🍠' },
    ],
    correctIndex: 1,
  },
  {
    id: 82,
    topic: 'Khám phá',
    question: 'Con vật nào có thể dự báo hiện tượng thời tiết mưa?',
    image: '🌧️',
    options: [
      { text: 'Chuồn chuồn', emoji: '🚁' },
      { text: 'Con bướm', emoji: '🦋' },
      { text: 'Con ong', emoji: '🐝' },
    ],
    correctIndex: 0,
  },
  {
    id: 83,
    topic: 'Khám phá',
    question: 'Trong các loại quả sau, quả nào chỉ có một hạt to?',
    image: '🥭',
    options: [
      { text: 'Quả na', emoji: '🍏' },
      { text: 'Quả cam', emoji: '🍊' },
      { text: 'Quả xoài', emoji: '🥭' },
    ],
    correctIndex: 2,
  },
  {
    id: 84,
    topic: 'Khám phá',
    question: 'Trong các vật sau, vật nào tan được trong nước?',
    image: '🥄',
    options: [
      { text: 'Đường', emoji: '🍬' },
      { text: 'Cát', emoji: '🏖️' },
      { text: 'Sỏi', emoji: '🪨' },
    ],
    correctIndex: 0,
  },
  {
    id: 85,
    topic: 'Khám phá',
    question: 'Con nào sau đây là côn trùng có lợi?',
    image: '🔍',
    options: [
      { text: 'Con ruồi', emoji: '🪰' },
      { text: 'Con ong', emoji: '🐝' },
      { text: 'Con muỗi', emoji: '🦟' },
    ],
    correctIndex: 1,
  },
  {
    id: 86,
    topic: 'Khám phá',
    question: 'Ngửi thấy mùi khét và khói từ bếp, con sẽ làm gì?',
    image: '🔥',
    options: [
      { text: 'Chạy vào bếp xem', emoji: '👀' },
      { text: 'Ra ngoài gọi bố mẹ', emoji: '🏃' },
      { text: 'Hắt nước vào bếp', emoji: '💦' },
    ],
    correctIndex: 1,
  },
  {
    id: 87,
    topic: 'Vận động',
    question:
      "Bài tập 'Đi trên ghế thể dục đầu đội túi cát' con đặt túi cát ở đâu?",
    image: '⚖️',
    options: [
      { text: 'Bàn tay', emoji: '🖐️' },
      { text: 'Bàn chân', emoji: '🦶' },
      { text: 'Trên đỉnh đầu', emoji: '👤' },
    ],
    correctIndex: 2,
  },
  {
    id: 88,
    topic: 'Vận động',
    question: 'Trò chơi nào sau đây là trò chơi dân gian?',
    image: '🎪',
    options: [
      { text: 'Kéo co', emoji: '🪢' },
      { text: 'Gấu và ong', emoji: '🐻' },
      { text: 'Chó sói xấu tính', emoji: '🐺' },
    ],
    correctIndex: 0,
  },
  {
    id: 89,
    topic: 'Vận động',
    question: "Bài 'Bật qua vật cản' các con phải thực hiện vận động gì?",
    image: '🚧',
    options: [
      { text: 'Nhảy', emoji: '💃' },
      { text: 'Tung', emoji: '🤾' },
      { text: 'Bật', emoji: '🦘' },
    ],
    correctIndex: 2,
  },
  {
    id: 90,
    topic: 'Vận động',
    question: 'Khi nhảy lò cò, chân con như thế nào?',
    image: '🦵',
    options: [
      { text: 'Nhảy cả 2 chân', emoji: '🐇' },
      { text: '1 chân co, 1 nhảy', emoji: '🦩' },
      { text: '2 chân đi tự nhiên', emoji: '🚶' },
    ],
    correctIndex: 1,
  },
  {
    id: 91,
    topic: 'Vận động',
    question: 'Khi bật liên tục qua chướng ngại vật, tay để ở đâu?',
    image: '🏃',
    options: [
      { text: 'Trên cao', emoji: '🙌' },
      { text: 'Chống hông', emoji: '🧍' },
      { text: 'Đưa ra trước', emoji: '🧟' },
    ],
    correctIndex: 1,
  },
  {
    id: 92,
    topic: 'Vận động',
    question: 'Khi đi kiễng chân các con đi như thế nào?',
    image: '🩰',
    options: [
      { text: 'Bằng mũi bàn chân', emoji: '🩰' },
      { text: 'Bằng gót chân', emoji: '👞' },
      { text: 'Bằng cả bàn chân', emoji: '👣' },
    ],
    correctIndex: 0,
  },
  {
    id: 93,
    topic: 'Vận động',
    question: 'Ném xa bằng 1 tay, tay cầm bao cát cùng chiều với chân nào?',
    image: '🤾',
    options: [
      { text: 'Chân đưa ra trước', emoji: '🦵' },
      { text: 'Chân đưa ra sau', emoji: '🔙' },
      { text: 'Không cùng chiều', emoji: '❌' },
    ],
    correctIndex: 1,
  },
  {
    id: 94,
    topic: 'Kỹ năng sống',
    question: 'Khi đi chơi cùng bố mẹ, chẳng may bị lạc con sẽ làm gì?',
    image: '😥',
    options: [
      { text: 'Nhờ người lạ đưa về', emoji: '🚶' },
      { text: 'Khóc chạy đi tìm', emoji: '😭' },
      { text: 'Đứng tại chỗ chờ', emoji: '🧍' },
    ],
    correctIndex: 2,
  },
  {
    id: 95,
    topic: 'Kỹ năng sống',
    question: 'Khi đi bộ em đi ở đâu?',
    image: '🚶',
    options: [
      { text: 'Dưới lòng đường', emoji: '🚗' },
      { text: 'Bên trái đường', emoji: '⬅️' },
      { text: 'Bên phải lề đường', emoji: '➡️' },
    ],
    correctIndex: 2,
  },
  {
    id: 96,
    topic: 'Kỹ năng sống',
    question: 'Khi có hỏa hoạn mọi người gọi số điện thoại nào?',
    image: '🔥',
    options: [
      { text: '114', emoji: '🚒' },
      { text: '115', emoji: '🚑' },
      { text: '113', emoji: '🚓' },
    ],
    correctIndex: 0,
  },
  {
    id: 97,
    topic: 'Kỹ năng sống',
    question: 'Khi được bạn chúc mừng sinh nhật em làm gì?',
    image: '🎂',
    options: [
      { text: 'Không nói gì', emoji: '😶' },
      { text: 'Em cảm ơn bạn', emoji: '🙏' },
      { text: 'Nhận quà đi luôn', emoji: '🎁' },
    ],
    correctIndex: 1,
  },
  {
    id: 98,
    topic: 'Kỹ năng sống',
    question: 'Khi muốn sang đường con sẽ làm gì?',
    image: '🚦',
    options: [
      { text: 'Tự chạy sang', emoji: '🏃' },
      { text: 'Nhờ người lớn dắt', emoji: '🤝' },
      { text: 'Rủ bạn sang cùng', emoji: '👯' },
    ],
    correctIndex: 1,
  },
  {
    id: 99,
    topic: 'Kỹ năng sống',
    question: 'Bạn đọc sách xong vứt luôn ở thảm cỏ, con làm gì?',
    image: '📖',
    options: [
      { text: 'Nhắc bạn cất sách', emoji: '🗣️' },
      { text: 'Mắng bạn', emoji: '😠' },
      { text: 'Mặc kệ bạn', emoji: '🙈' },
    ],
    correctIndex: 0,
  },
  {
    id: 100,
    topic: 'Kỹ năng sống',
    question: 'Khi được người lạ cho quà và rủ đi chơi con làm gì?',
    image: '🍬',
    options: [
      { text: 'Cảm ơn, nhận quà, đi', emoji: '🚶' },
      { text: 'Không nhận, không đi', emoji: '🚫' },
      { text: 'Cứ nhận quà', emoji: '🎁' },
    ],
    correctIndex: 1,
  },
  {
    id: 101,
    topic: 'Kỹ năng sống',
    question: 'Con làm gì nếu phát hiện có người lạ theo dõi?',
    image: '👀',
    options: [
      { text: 'Tìm đến nơi đông người', emoji: '🏬' },
      { text: 'Chạy đi tìm chỗ trốn', emoji: '🙈' },
      { text: 'Cứ đi nhanh về nhà', emoji: '🏃' },
    ],
    correctIndex: 0,
  },
  {
    id: 102,
    topic: 'Kỹ năng sống',
    question: 'Đang chơi gần nhà có người lạ rủ đi chơi con sẽ làm gì?',
    image: '🏡',
    options: [
      { text: 'Không đi, chạy về nhà', emoji: '🏃' },
      { text: 'Đòi họ mua quà', emoji: '🎁' },
      { text: 'Đi cùng họ', emoji: '🚶' },
    ],
    correctIndex: 0,
  },
  {
    id: 103,
    topic: 'Kỹ năng sống',
    question: 'Mưa to và sấm sét khi ở công viên. Con nên làm gì?',
    image: '🌩️',
    options: [
      { text: 'Trú dưới gốc cây to', emoji: '🌳' },
      { text: 'Tìm chỗ trú an toàn', emoji: '🏠' },
      { text: 'Tiếp tục chơi', emoji: '⚽' },
    ],
    correctIndex: 1,
  },
  {
    id: 104,
    topic: 'Kỹ năng sống',
    question: 'Con vật nào nhẹ nhất?',
    image: '⚖️',
    options: [
      { text: 'Con lợn', emoji: '🐷' },
      { text: 'Con mèo', emoji: '🐱' },
      { text: 'Con ốc sên', emoji: '🐌' },
    ],
    correctIndex: 2,
  },
  {
    id: 105,
    topic: 'Kỹ năng sống',
    question: 'Đi chơi nhặt được chiếc ví con sẽ làm gì?',
    image: '👛',
    options: [
      { text: 'Mở ví ra xem', emoji: '👀' },
      { text: 'Nhặt lên không nói gì', emoji: '🤐' },
      { text: 'Đưa cho bố mẹ', emoji: '👨‍👩‍👦' },
    ],
    correctIndex: 2,
  },
  {
    id: 106,
    topic: 'Kỹ năng sống',
    question: 'Bệnh tay-chân-miệng lây qua đường nào?',
    image: '🦠',
    options: [
      { text: 'Đường tiêu hóa', emoji: '👄' },
      { text: 'Đường hô hấp', emoji: '👃' },
      { text: 'Đường máu', emoji: '🩸' },
    ],
    correctIndex: 0,
  },
  {
    id: 107,
    topic: 'Kỹ năng sống',
    question: 'Đầu đuôi vuông vắn... thân chia nhiều đốt. Là cái gì?',
    image: '📏',
    options: [
      { text: 'Cục tẩy', emoji: '🧼' },
      { text: 'Thước kẻ', emoji: '📏' },
      { text: 'Hộp bút', emoji: '🧰' },
    ],
    correctIndex: 1,
  },
  {
    id: 108,
    topic: 'Kỹ năng sống',
    question: 'Mùa gì rét buốt, gió bấc thổi tràn, phải mặc ấm?',
    image: '🧣',
    options: [
      { text: 'Mùa đông', emoji: '❄️' },
      { text: 'Mùa thu', emoji: '🍂' },
      { text: 'Mùa Xuân', emoji: '🌸' },
    ],
    correctIndex: 0,
  },
  {
    id: 109,
    topic: 'Kỹ năng sống',
    question: 'Nhóm thực phẩm nào sau đây giàu chất đạm?',
    image: '🍗',
    options: [
      { text: 'Gạo, khoai', emoji: '🍠' },
      { text: 'Thịt, cá, trứng', emoji: '🥩' },
      { text: 'Rau, củ, quả', emoji: '🥦' },
    ],
    correctIndex: 1,
  },
  {
    id: 110,
    topic: 'Kỹ năng sống',
    question: 'Loài vật nào vừa sống trên cạn vừa sống dưới nước?',
    image: '🐸',
    options: [
      { text: 'Con cá', emoji: '🐟' },
      { text: 'Con voi', emoji: '🐘' },
      { text: 'Con ếch', emoji: '🐸' },
    ],
    correctIndex: 2,
  },
  {
    id: 111,
    topic: 'Kỹ năng sống',
    question: 'Khi vẽ lá cờ Tổ quốc, em cần những màu nào?',
    image: '🖍️',
    options: [
      { text: 'Xanh, đỏ', emoji: '🔵🔴' },
      { text: 'Đỏ, vàng', emoji: '🔴🟡' },
      { text: 'Tím, hồng', emoji: '🟣🩷' },
    ],
    correctIndex: 1,
  },
  {
    id: 112,
    topic: 'Kỹ năng sống',
    question: "Truyện 'Giọt nước tí xíu', ai rủ tí xíu vào đất liền?",
    image: '💧',
    options: [
      { text: 'Ông mặt trời', emoji: '☀️' },
      { text: 'Cô mây', emoji: '☁️' },
      { text: 'Chị gió', emoji: '🌬️' },
    ],
    correctIndex: 0,
  },
  {
    id: 113,
    topic: 'Kỹ năng sống',
    question: 'Muốn sang đường, bé làm gì để an toàn nhất?',
    image: '🛣️',
    options: [
      { text: 'Tự chạy thật nhanh', emoji: '🏃' },
      { text: 'Nắm tay người lớn', emoji: '🤝' },
      { text: 'Đi 1 mình', emoji: '🚶' },
    ],
    correctIndex: 1,
  },
  {
    id: 114,
    topic: 'Kỹ năng sống',
    question: 'Hiệu trưởng trường Mầm non Nhật Tảo của con tên là gì?',
    image: '👩‍🏫',
    options: [
      { text: 'Cô Trần Thị Kim Thu', emoji: '👩' },
      { text: 'Cô Trần Kim Thu', emoji: '👱‍♀️' },
      { text: 'Cô Trần Thị Thu', emoji: '👧' },
    ],
    correctIndex: 0,
  },
  {
    id: 115,
    topic: 'Kỹ năng sống',
    question: 'Khi cần cấp cứu người bị thương, gọi số nào?',
    image: '🚑',
    options: [
      { text: '113', emoji: '🚓' },
      { text: '114', emoji: '🚒' },
      { text: '115', emoji: '🚑' },
    ],
    correctIndex: 2,
  },
  {
    id: 116,
    topic: 'Kỹ năng sống',
    question: 'Có kẻ trộm đột nhập vào nhà thì gọi số nào?',
    image: '🚓',
    options: [
      { text: '113', emoji: '🚓' },
      { text: '114', emoji: '🚒' },
      { text: '115', emoji: '🚑' },
    ],
    correctIndex: 0,
  },
  {
    id: 117,
    topic: 'Toán',
    question: 'Hôm nay là thứ 2, ngày kia là thứ mấy?',
    image: '🗓️',
    options: [
      { text: 'Thứ 3', emoji: '3️⃣' },
      { text: 'Thứ 4', emoji: '4️⃣' },
      { text: 'Thứ 5', emoji: '5️⃣' },
    ],
    correctIndex: 1,
  },
  {
    id: 118,
    topic: 'Toán',
    question: 'Hôm nay là thứ 4, hôm qua là thứ mấy?',
    image: '📅',
    options: [
      { text: 'Thứ 3', emoji: '3️⃣' },
      { text: 'Thứ 4', emoji: '4️⃣' },
      { text: 'Thứ 5', emoji: '5️⃣' },
    ],
    correctIndex: 0,
  },
  {
    id: 119,
    topic: 'Toán',
    question: 'Hôm qua là thứ 6, ngày mai là thứ mấy?',
    image: '📅',
    options: [
      { text: 'Thứ 6', emoji: '6️⃣' },
      { text: 'Thứ 7', emoji: '7️⃣' },
      { text: 'Chủ nhật', emoji: '☀️' },
    ],
    correctIndex: 2,
  },
  {
    id: 120,
    topic: 'Tạo hình',
    question: 'Để xé hình tròn, bé dùng kỹ năng xé nào?',
    image: '✂️',
    options: [
      { text: 'Xé thành đường thẳng', emoji: '📏' },
      { text: 'Xé nhích dần đường cong', emoji: '🔄' },
      { text: 'Xé vụn', emoji: '🗑️' },
    ],
    correctIndex: 1,
  },
  {
    id: 121,
    topic: 'Toán',
    question: 'Hôm qua là thứ 3, ngày kia là thứ mấy?',
    image: '🗓️',
    options: [
      { text: 'Thứ 6', emoji: '6️⃣' },
      { text: 'Thứ 5', emoji: '5️⃣' },
      { text: 'Thứ 4', emoji: '4️⃣' },
    ],
    correctIndex: 0,
  },
];

export default function App() {
  const [started, setStarted] = useState(false);
  // Thêm mảng chứa câu hỏi ngẫu nhiên cho mỗi vòng chơi
  const [gameQuestions, setGameQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);
  const [milestoneMessage, setMilestoneMessage] = useState(null); // State quản lý popup khen thưởng

  const synth = window.speechSynthesis;

  // Số câu hỏi tối đa cho 1 lượt chơi (có thể đổi thành 10, 20...)
  const QUESTIONS_PER_GAME = 15;

  useEffect(() => {
    return () => {
      synth.cancel();
    };
  }, []);

  useEffect(() => {
    if (started && !gameFinished && gameQuestions.length > 0) {
      readCurrentQuestion();
    }
  }, [currentIndex, started, gameQuestions]);

  const readText = (text, onEndCallback) => {
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'vi-VN';
    utterance.rate = 0.85;
    utterance.pitch = 1.1;

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => {
      setIsPlaying(false);
      if (onEndCallback) onEndCallback();
    };

    synth.speak(utterance);
  };

  const readCurrentQuestion = () => {
    const q = gameQuestions[currentIndex];
    const textToRead = `Câu hỏi: ${q.question} ... Đáp án A: ${q.options[0].text}. ... Đáp án B: ${q.options[1].text}. ... Đáp án C: ${q.options[2].text}.`;
    readText(textToRead);
  };

  const handleStart = (mode) => {
    if (mode === 'all') {
      // Chế độ ôn tập: Lấy toàn bộ 121 câu theo thứ tự
      setGameQuestions([...questionsDatabase]);
    } else {
      // Chế độ ngẫu nhiên: Trộn và cắt ra 15 câu
      const shuffled = [...questionsDatabase].sort(() => 0.5 - Math.random());
      const selectedQuestions = shuffled.slice(0, QUESTIONS_PER_GAME);
      setGameQuestions(selectedQuestions);
    }

    setStarted(true);
    setScore(0);
    setCurrentIndex(0);
    setGameFinished(false);
    setMilestoneMessage(null);
  };

  const getMilestoneMessage = (newScore) => {
    const milestones = {
      5: 'Tuyệt vời! Bé đã trả lời đúng 5 câu rồi! Tặng bé 5 ngôi sao! ⭐⭐⭐⭐⭐',
      10: 'Xuất sắc! 10 câu đúng rồi! Bé thật thông minh! 🎉',
      20: 'Oa! 20 câu đúng! Bé giỏi quá, thêm một tràng pháo tay! 👏',
      30: 'Quá đỉnh! 30 câu đúng! Bé sắp thành chuyên gia rồi! 🚀',
      50: 'Siêu phàm! 50 câu đúng! Bé đúng là thần đồng! 👑',
      80: 'Tuyệt đỉnh! 80 câu đúng rồi! Bé kiên trì quá! 🏃‍♂️',
      100: 'Không thể tin nổi! 100 câu đúng! Bé là nhà vô địch! 🏆',
    };
    return milestones[newScore] || null;
  };

  const handleAnswerClick = (index) => {
    if (selectedAnswer !== null) return;

    const q = gameQuestions[currentIndex];
    setSelectedAnswer(index);
    synth.cancel();

    if (index === q.correctIndex) {
      setIsCorrect(true);
      const newScore = score + 1;
      setScore(newScore);

      const milestoneText = getMilestoneMessage(newScore);

      // Nếu bé đạt mốc điểm thưởng, hiện popup khen ngợi
      if (milestoneText) {
        setMilestoneMessage(milestoneText);
        readText(milestoneText);
      } else {
        readText('Đúng rồi! Bé giỏi quá!');
        setTimeout(() => {
          handleNext();
        }, 2500);
      }
    } else {
      setIsCorrect(false);
      readText('Chưa đúng rồi! Bé chọn lại nhé.');
      setTimeout(() => {
        setSelectedAnswer(null);
        setIsCorrect(null);
      }, 1500);
    }
  };

  const handleNext = () => {
    if (currentIndex < gameQuestions.length - 1) {
      setSelectedAnswer(null);
      setIsCorrect(null);
      setCurrentIndex(currentIndex + 1);
    } else {
      setGameFinished(true);
      readText(
        `Chúc mừng bé đã hoàn thành! Bé trả lời đúng ${score} trên tổng số ${gameQuestions.length} câu.`
      );
    }
  };

  const replayAudio = () => {
    readCurrentQuestion();
  };

  if (!started) {
    return (
      <div className="min-h-screen bg-yellow-100 flex flex-col items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full text-center border-4 border-yellow-400">
          <h1 className="text-4xl font-bold text-red-500 mb-6 drop-shadow-md">
            🔔 RUNG CHUÔNG VÀNG 🔔
          </h1>
          <p className="text-2xl text-blue-600 font-semibold mb-6">
            Dành cho bé 5-6 tuổi
          </p>
          <div className="text-8xl mb-6 animate-bounce">👦👧</div>
          <p className="text-gray-500 mb-6 italic font-medium">
            Ba mẹ hãy chọn chế độ cho bé nhé!
          </p>

          <div className="flex flex-col gap-4">
            <button
              onClick={() => handleStart('random')}
              className="bg-green-500 hover:bg-green-600 text-white text-2xl md:text-3xl font-bold py-5 px-6 rounded-full shadow-lg transform transition hover:scale-105 active:scale-95 w-full flex items-center justify-center gap-3"
            >
              <span>🎲</span> Chơi ngẫu nhiên (15 câu)
            </button>
            <button
              onClick={() => handleStart('all')}
              className="bg-blue-500 hover:bg-blue-600 text-white text-xl md:text-2xl font-bold py-4 px-6 rounded-full shadow-lg transform transition hover:scale-105 active:scale-95 w-full flex items-center justify-center gap-3"
            >
              <span>📚</span> Ôn tập toàn bộ (121 câu)
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameFinished) {
    return (
      <div className="min-h-screen bg-pink-100 flex flex-col items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full text-center border-4 border-pink-400">
          <h1 className="text-4xl font-bold text-red-500 mb-6">
            🎉 HOÀN THÀNH! 🎉
          </h1>
          <div className="text-8xl mb-6">🏆</div>
          <p className="text-3xl font-bold text-blue-600 mb-4">
            Bé rất xuất sắc!
          </p>
          <p className="text-2xl text-gray-700 mb-8">
            Số câu đúng: {score} / {gameQuestions.length}
          </p>
          <button
            onClick={() => {
              synth.cancel(); // Dừng âm thanh cũ nếu còn
              setStarted(false); // Quay lại màn hình chọn chế độ
            }}
            className="bg-purple-500 hover:bg-purple-600 text-white text-2xl font-bold py-4 px-8 rounded-full shadow-lg flex items-center justify-center gap-2 mx-auto"
          >
            <span>🏠</span> Về màn hình chính
          </button>
        </div>
      </div>
    );
  }

  // Đề phòng trường hợp lỗi gameQuestions chưa có dữ liệu
  if (gameQuestions.length === 0) return null;

  const currentQ = gameQuestions[currentIndex];
  const progress = (currentIndex / gameQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col font-sans pb-10">
      <div className="w-full bg-gray-200 h-4">
        <div
          className="bg-green-500 h-4 transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="flex-1 max-w-4xl w-full mx-auto px-4 mt-6 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-2 md:gap-4">
            <div className="bg-yellow-400 text-yellow-900 font-bold px-4 py-2 md:px-6 rounded-full border-2 border-yellow-500 text-lg md:text-xl shadow-sm">
              Câu {currentIndex + 1} / {gameQuestions.length}
            </div>
            {/* Thanh hiển thị điểm số */}
            <div className="bg-green-400 text-green-900 font-bold px-4 py-2 md:px-6 rounded-full border-2 border-green-500 text-lg md:text-xl shadow-sm flex items-center gap-1">
              ⭐ {score} Điểm
            </div>
          </div>

          <button
            onClick={replayAudio}
            className={`flex items-center gap-2 px-6 py-2 rounded-full text-xl font-bold text-white transition-all shadow-md
              ${
                isPlaying
                  ? 'bg-red-500 animate-pulse'
                  : 'bg-blue-500 hover:bg-blue-600'
              }`}
          >
            {isPlaying ? '🔊 Đang đọc...' : '🔈 Nghe lại'}
          </button>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border-b-8 border-blue-200 relative">
          <span className="absolute -top-4 -left-4 bg-red-500 text-white text-sm font-bold px-4 py-1 rounded-full transform -rotate-12 border-2 border-white">
            {currentQ.topic}
          </span>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="text-8xl bg-blue-50 w-32 h-32 flex items-center justify-center rounded-full shrink-0 shadow-inner">
              {currentQ.image}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight text-center md:text-left">
              {currentQ.question}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {currentQ.options.map((opt, idx) => {
            let buttonClass =
              'bg-white border-4 border-gray-200 text-gray-700 hover:border-blue-400 hover:bg-blue-50';

            if (selectedAnswer === idx) {
              if (isCorrect) {
                buttonClass =
                  'bg-green-100 border-4 border-green-500 text-green-800 scale-105';
              } else {
                buttonClass =
                  'bg-red-100 border-4 border-red-500 text-red-800 animate-shake';
              }
            } else if (
              selectedAnswer !== null &&
              idx === currentQ.correctIndex
            ) {
              buttonClass =
                'bg-green-50 border-4 border-green-400 text-green-700 opacity-80';
            }

            const letter = idx === 0 ? 'A' : idx === 1 ? 'B' : 'C';

            return (
              <button
                key={idx}
                onClick={() => handleAnswerClick(idx)}
                disabled={selectedAnswer !== null}
                className={`relative flex flex-col items-center justify-center p-6 rounded-3xl shadow-lg transition-all duration-300 ${buttonClass}`}
                style={
                  selectedAnswer === idx && !isCorrect
                    ? { animation: 'shake 0.5s' }
                    : {}
                }
              >
                <div className="absolute top-2 left-4 text-2xl font-bold text-gray-400">
                  {letter}
                </div>
                <div className="text-7xl mb-4 mt-4 drop-shadow-md">
                  {opt.emoji}
                </div>
                <div className="text-2xl font-bold text-center leading-tight">
                  {opt.text}
                </div>

                {selectedAnswer === idx && isCorrect && (
                  <div className="absolute top-2 right-4 text-4xl animate-bounce">
                    ⭐
                  </div>
                )}
                {selectedAnswer === idx && isCorrect === false && (
                  <div className="absolute top-2 right-4 text-4xl">❌</div>
                )}
              </button>
            );
          })}
        </div>

        {selectedAnswer !== null && isCorrect && !milestoneMessage && (
          <div className="mt-8 flex justify-center animate-pulse">
            <p className="text-2xl font-bold text-green-600">
              Đang chuyển câu tiếp theo...
            </p>
          </div>
        )}
      </div>

      {/* Popup Chúc mừng khi đạt mốc điểm */}
      {milestoneMessage && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl border-8 border-yellow-400 animate-bounce">
            <div className="text-7xl mb-4">🌟🎉🏆</div>
            <h2 className="text-4xl font-bold text-red-500 mb-4">Tuyệt vời!</h2>
            <p className="text-2xl text-blue-600 font-semibold mb-8">
              {milestoneMessage}
            </p>
            <button
              onClick={() => {
                setMilestoneMessage(null);
                synth.cancel(); // Tắt đọc nếu bé bấm chuyển câu luôn
                handleNext();
              }}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full text-2xl font-bold w-full shadow-lg transform transition hover:scale-105 active:scale-95"
            >
              Chơi tiếp nhé! ▶️
            </button>
          </div>
        </div>
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes shake {
          0% { transform: translate(1px, 1px) rotate(0deg); }
          10% { transform: translate(-1px, -2px) rotate(-1deg); }
          20% { transform: translate(-3px, 0px) rotate(1deg); }
          30% { transform: translate(3px, 2px) rotate(0deg); }
          40% { transform: translate(1px, -1px) rotate(1deg); }
          50% { transform: translate(-1px, 2px) rotate(-1deg); }
          60% { transform: translate(-3px, 1px) rotate(0deg); }
          70% { transform: translate(3px, 1px) rotate(-1deg); }
          80% { transform: translate(-1px, -1px) rotate(1deg); }
          90% { transform: translate(1px, 2px) rotate(0deg); }
          100% { transform: translate(1px, -2px) rotate(-1deg); }
        }
        .animate-shake {
          animation: shake 0.5s;
        }
      `,
        }}
      />
    </div>
  );
}
