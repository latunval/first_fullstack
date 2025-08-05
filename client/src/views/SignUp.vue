<template>
  <div>
    <h1>Register</h1>
    <form @submit.prevent="SignUp" method="post">
      <div class="form-group">
        <label for="name">Name: </label>
        <input type="text" name="name" v-model="name" id="name" required />
      </div>
      <div class="form-group">
        <label for="email">Email: </label>
        <input type="email" name="email" v-model="email" id="email" required />
      </div>
      <div class="form-group">
        <label for="password">Password: </label>
        <input
          type="password"
          name="password"
          v-model="password"
          id="password"
          required
        />
      </div>
      <div class="form-group">
        <label for="confirm_password">Confirm Password</label>
        <input
          type="password"
          name="confirm_password"
          v-model="confirm_password"
          id="confirm_password"
          required
        />
      </div>
      <button class="btn" type="submit">Sign-up</button>
    </form>
  </div>
</template>

<script>
import api from "../services/api.js";

export default {
  data() {
    return {
      name: "",
      email: "",
      password: "",
      confirm_password: "",
      nameRegex: /^[a-zA-Z '.-]*$/,
      passwordRegex:
        /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])(?=\S+$).{8,32}$/,
      emailRegex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    };
  },
  methods: {
    async SignUp() {
      try {
        const { name, email, password, confirm_password } = this;

        // Validation
        if (!name.trim()) return alert("Please input name");
        if (!this.nameRegex.test(name)) return alert("Invalid name format");
        if (!email.trim()) return alert("Please input your email");
        if (!this.emailRegex.test(email)) return alert("Invalid email format");
        if (!password.trim()) return alert("Please enter password");
        if (!this.passwordRegex.test(password))
          return alert(
            "Password must include uppercase, lowercase, number, special character and 8+ characters"
          );
        if (password !== confirm_password)
          return alert("Passwords do not match");

        const details = { name, email, password };

        const response = await api.register(details);

        if (response.data && response.data.success) {
          alert("Registered successfully.");
          this.$router.push({ name: "LogIn" }); // ensure 'LogIn' is defined in router
        } else {
          alert(response.data.message || "Registration failed. Try again.");
        }

        this.name = "";
        this.email = "";
        this.password = "";
        this.confirm_password = "";
      } catch (error) {
        if (error.response && error.response.data && error.response.data.message) {
          alert(error.response.data.message);
        } else {
          alert("Something went wrong. Check your connection or input.");
          console.error("Error during registration:", error);
        }
      }
    },
  },
};
</script>

<style scoped>
/* Add your styles here */
</style>
