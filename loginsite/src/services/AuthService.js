import axios from 'axios';
// const API_URL = "https://dummyjson.com/auth";

const AuthService = {
  user: null,  
  // login(email, password) {
  //   return axios.post('http://localhost:8080/login', {
  //     email: email,
  //     password: password
  //   }).then((response) => {

  //     const token = response.data.token;
  //     localStorage.setItem('token', token);
  //     localStorage.setItem('user', JSON.stringify(response.data.user));
  //     return response.data;
  //   });
  // },
  // login(username, password) {
  //   return axios
  //     .post(
  //       `${API_URL}/login`,
  //       {
  //         username,
  //         password,
  //       },
  //       {
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //       }
  //     )
  //     .then((response) => {
  //       const token = response.data.token;
  //        console.log("JWT Token :", token);
  //       localStorage.setItem("token", token);
  //       localStorage.setItem("user", JSON.stringify(response.data));

  //       this.user = response.data;
  //        console.log("User stored in AuthService:", this.user);
  //       return response.data;
  //     });
  // },

  login(email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password && password.length >= 6) {
          this.user = { email, name: email.split('@')[0] };
          localStorage.setItem('user', JSON.stringify(this.user));
          localStorage.setItem('token', 'fake-token');
          resolve(this.user);
        } else {
          reject('Invalid email or password (min 6 chars)');
        }
      }, 1000);
    });
  },

  logout() {
    this.user = null;
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  },

  isLoggedIn() {
    return !!localStorage.getItem('token');
  },

   authHeader() {
    const token = localStorage.getItem("token");
    if (token) {
      return { Authorization: `Bearer ${token}` };
    }
    return {};
  },


  getUser() {
    if (this.user) return this.user;
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  }
};

export default AuthService;
