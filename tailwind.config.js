module.exports = {
  theme: {
    extend: {
      keyframes: {
        'buffer-progress': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        },
        'buffer-progress-delayed': {
          '0%': { transform: 'translateX(-100%)' },
          '50%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        }
      },
      animation: {
        'buffer-progress': 'buffer-progress 2s ease-in-out infinite',
        'buffer-progress-delayed': 'buffer-progress-delayed 2s ease-in-out infinite'
      }
    }
  }
}