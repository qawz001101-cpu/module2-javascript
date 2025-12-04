// Khai báo văn bản mặc định để sử dụng trong hàm unDo
const DEFAULT_TEXT = "Hover over an image below to display here.";

/* ---------------------------------------------------- */
/* Hàm được gọi khi chuột di chuyển qua ảnh nhỏ (onmouseover) */
/* ---------------------------------------------------- */
function upDate(previewPic) {
    // 1. Kiểm tra sự kiện
    console.log("Sự kiện 'onmouseover' đã được kích hoạt.");

    const newAltText = previewPic.alt;
    const newSrcUrl = previewPic.src;
    
    // 2. In ra thông tin về biến (Yêu cầu)
    console.log("Alt Text (Văn bản thay thế):", newAltText);
    console.log("Source URL (Đường dẫn ảnh):", newSrcUrl);

    // Lấy các phần tử DOM cần thao tác
    const mainImage = document.getElementById('main-image');
    const mainText = document.getElementById('image-text');

    // 3. Thay đổi URL của thẻ <img> chính
    // Ảnh lớn sẽ hiển thị, thay thế ảnh cũ (nếu có)
    mainImage.src = newSrcUrl;
    mainImage.alt = newAltText; // Cập nhật alt cho ảnh lớn (tính trợ năng tốt)
    
    // 4. Thay đổi Văn bản của phần tử id="image-text" (Yêu cầu)
    mainText.innerHTML = newAltText;
    
    // Ẩn văn bản mặc định khi ảnh đã tải
    mainText.style.display = 'block'; 
    // Nếu bạn muốn ẩn văn bản và chỉ hiện ảnh khi hover, dùng: mainText.style.display = 'none';
}

/* ---------------------------------------------------- */
/* Hàm được gọi khi chuột rời khỏi ảnh nhỏ (onmouseout) */
/* ---------------------------------------------------- */
function unDo() {
    // Lấy các phần tử DOM cần thao tác
    const mainImage = document.getElementById('main-image');
    const mainText = document.getElementById('image-text');

    // 5. Khôi phục Hình nền/Ảnh về giá trị gốc (Yêu cầu)
    mainImage.src = ""; // Xóa đường dẫn ảnh

    // 6. Khôi phục Văn bản về giá trị gốc (Yêu cầu)
    mainText.innerHTML = DEFAULT_TEXT;
    
    // Đảm bảo văn bản hiện lại
    mainText.style.display = 'block';
}