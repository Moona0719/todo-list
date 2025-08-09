tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                'neon-pink': '#ff6ec7',
                'neon-blue': '#00f2fe',
                'neon-purple': '#9d50bb',
                'dark-bg': '#1a1a2e',
            },
            fontFamily: {
                'sans': ['"DM Sans"', 'sans-serif'],
            },
            boxShadow: {
                'neon': '0 0 10px theme("colors.neon-pink"), 0 0 20px theme("colors.neon-purple")',
                'neon-sm': '0 0 5px theme("colors.neon-pink"), 0 0 10px theme("colors.neon-purple")',
            }
        }
    }
}