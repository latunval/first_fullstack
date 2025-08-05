<template>
  <div>
    <header>
      <nav>
        <h1>
          <router-link to="/">Trainee Network</router-link>
        </h1>
        <router-link v-if="isLoggedIn" :to="{ name: 'TraineesList' }">All Trainee</router-link>
        <router-link v-if="isLoggedIn" :to="{ name: 'CreateTrainee' }">Create New Trainee</router-link>
        <router-link v-else :to="{ name: 'sign-up' }">Register</router-link>
        <router-link v-if="!isLoggedIn" :to="{ name: 'LogIn' }">Log in</router-link>
        <button v-if="isLoggedIn" @click="handleLogout" class="logout-btn">Logout</button>
      </nav>
    </header>

    <main class="container">
      <router-view />
    </main>
  </div>
</template>

<script>
import api from '../services/api';

export default {
  data() {
    return {
      isLoggedIn: false,
    };
  },
  async created() {
    this.checkAuthStatus();
  },
  methods: {
    checkAuthStatus() {
      // First check if we have a stored token
      if (api.isAuthenticated()) {
        this.isLoggedIn = true;
        // Optionally verify with server
        this.verifyWithServer();
      } else {
        this.isLoggedIn = false;
      }
    },
    async verifyWithServer() {
      try {
        const response = await api.getUser();
        if (response.data) {
          this.isLoggedIn = true;
        } else {
          this.isLoggedIn = false;
        }
      } catch (err) {
        console.error('Auth verification failed:', err);
        this.isLoggedIn = false;
      }
    },
    async handleLogout() {
      try {
        await api.logout();
        this.isLoggedIn = false;
        this.$router.push({ name: 'Home' });
      } catch (error) {
        console.error('Logout failed:', error);
        // Still clear local state even if server logout fails
        this.isLoggedIn = false;
        this.$router.push({ name: 'Home' });
      }
    }
  },
  watch: {
    // Watch for route changes to update auth status
    '$route'() {
      this.checkAuthStatus();
    }
  }
};
</script>

<style scoped>
.logout-btn {
  background: none;
  border: none;
  color: inherit;
  text-decoration: underline;
  cursor: pointer;
  padding: 0;
  font: inherit;
}

.logout-btn:hover {
  color: #007bff;
}
</style>
