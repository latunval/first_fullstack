<template>
  <div>
    <h1>Login</h1>
    <form @submit.prevent="Login" method="post">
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
      <button class="btn" type="submit">Log-in</button>
    </form>
  </div>
</template>

<script>
import api from "../services/api.js";

export default {
  data() {
    return {
      email: "",
      password: "",
    };
  },
  methods: {
    async Login() {
      if (!this.email.trim() || !this.password.trim()) {
        alert("Please fill all fields");
        return;
      }

      try {
        const credentials = {
          email: this.email,
          password: this.password,
        };

        const response = await api.login(credentials);

        if (response.data && response.data.success) {
          alert("Login successful");
          // Emit an event to notify parent components about login
          this.$emit('login-success');
          this.$router.push({ name: "Home" });
        } else {
          alert(response.data.message || "Unexpected response from server.");
        }
      } catch (error) {
        if (error.response && error.response.data && error.response.data.message) {
          alert(error.response.data.message);
        } else {
          alert("Something went wrong during login");
          console.error(error);
        }
      }
    }
  }
};
</script>

<style scoped>
/* Optional styling */
</style>
