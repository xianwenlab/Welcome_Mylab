/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#2E3B37',     // 墨青（标题/正文/页脚）
        paper: '#F6FBF9',   // 青瓷亮底
        gold: '#35847B',    // 青瓷色（强调色，沿用类名）
        mist: '#D9ECE5',    // 淡青雾
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', 'Georgia', 'serif'],
        sans: ['"Noto Sans SC"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 14px rgba(46,59,55,0.07), 0 1px 3px rgba(46,59,55,0.05)',
        lift: '0 10px 30px rgba(46,59,55,0.13)',
      },
    },
  },
  plugins: [],
}
