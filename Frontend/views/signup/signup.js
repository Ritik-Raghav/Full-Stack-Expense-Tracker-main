const frontendBaseUrl = "http://127.0.0.1:5500";
const backendBaseUrl = "http://localhost:3000";

const form = document.querySelector('#signup-form');

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const username = event.target.username.value;
    const email = event.target.email.value;
    const password = event.target.password.value;

    const userObj = {
        username,
        email,
        password
    }

    try {
        const response = await axios.post(`${backendBaseUrl}/signup/user`, userObj);
        const user = response.data;
        alert('User signed up successfully');
        window.location.href = `${frontendBaseUrl}/Frontend/views/login/login.html`
        console.log(user)
    }
    catch(error) {
        console.log(error);
        alert('User already exists!');
    }

    event.target.reset();
})