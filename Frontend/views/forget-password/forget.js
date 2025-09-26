const frontendBaseUrl = "http://127.0.0.1:5500";
const backendBaseUrl = "http://localhost:3000";

const forgetForm = document.querySelector('#forget-form');

forgetForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = e.target.email.value;

    const obj = {
        email
    };

    try {
        const response = await axios.post(`${backendBaseUrl}/password/forgotpassword`, obj);
        console.log(response);
        alert('Email sent successfully');
        window.location.href = `${frontendBaseUrl}/Frontend/views/login/login.html`;
    }
    catch(error) {
        console.log(error);
    }
    e.target.reset();
})
