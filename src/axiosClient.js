import axios from "axios";



const axiosClient = axios.create({
    baseURL: 'http://localhost:9090/',
    timeout: 1000,
    headers: {
      'Authorization': `Basic dHVzaTp1c2VyMVBhc3M=`,
      'Content-Type': 'application/json'
    },
  });

  export default axiosClient;