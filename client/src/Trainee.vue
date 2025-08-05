
<template>
  <Layout>
    <RouterView />
  </Layout>
</template>

<script>
import Layout from "./components/Layout.vue";
export default { 
  components: {
    Layout,
  },
  data() {
    return {
      logoutTimer: null,
      INACTIVITY_LIMIT: 3 * 60 * 1000, 
    };
  },
  mounted() {
    if (sessionStorage.getItem('auth_token')) {
      this.initializeAutoLogout();
    }
  },
  methods: {
    initializeAutoLogout() {
      this.resetTimer();

      // Listen for user interactions
      ['mousemove', 'keydown', 'click', 'scroll'].forEach((evt) =>
        window.addEventListener(evt, this.resetTimer)
      );
    },
    resetTimer() {
      clearTimeout(this.logoutTimer);
      sessionStorage.setItem('lastActivity', Date.now().toString());
      this.logoutTimer = setTimeout(this.autoLogout, this.INACTIVITY_LIMIT);
    },
    autoLogout() {
      alert('You have been logged out due to inactivity.');
      sessionStorage.removeItem('auth_token');
      sessionStorage.removeItem('user');
      this.$router.push('/login');
    },
  },
  beforeUnmount() {
    ['mousemove', 'keydown', 'click', 'scroll'].forEach((evt) =>
      window.removeEventListener(evt, this.resetTimer)
    );
    clearTimeout(this.logoutTimer);
  },
};
</script>


<style scoped>

</style>
