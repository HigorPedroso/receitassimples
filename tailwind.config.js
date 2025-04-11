module.exports = {
  // ... other config
  theme: {
    extend: {
      // ... other extensions
      keyframes: {
        'search-progress': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        }
      },
      animation: {
        'search-progress': 'search-progress 1.5s ease-in-out infinite'
      }
    }
  }
}