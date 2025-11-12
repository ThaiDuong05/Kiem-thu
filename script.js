document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault(); // Ngăn chặn hành động mặc định của form

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');
    const stayIn = document.getElementById('stayIn').checked;

    if (!email) {
        errorMessage.textContent = 'Username không được để trống.';
        return;
    }

    if (email.length < 3 || email.length > 30) {
        errorMessage.textContent = 'Độ dài Username phải nằm trong khoảng 3 đến 30 ký tự.';
        return;
    }

    if (!password) {
        errorMessage.textContent = 'Password không được để trống.';
        return;
    }

    if (password.length < 3) {
        errorMessage.textContent = 'Độ dài Password quá ngắn, tối thiểu chứa 3 ký tự';
        return;
    }

    if (password.length < 3 || password.length > 30) {
        errorMessage.textContent = 'Độ dài password phải nằm trong khoảng 3 đến 30 ký tự.';
        return;
    }

    if(email != "admin@gmail.com" || password != "123456"){
        errorMessage.textContent = 'Username hoặc Password đã nhập sai.';
        return;
    }

    errorMessage.textContent = ''; // Xóa thông báo lỗi

    if(email == "admin@gmail.com" || password == "123456"){
        location.href = "dashboard.html";
        return;
    }

    
    //Kiểm tra sự kiện nút stayIn
    // if(stayIn){

    // }
    // else{

    // }
});
