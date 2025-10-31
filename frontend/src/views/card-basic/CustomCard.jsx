// MUI Imports
import Card from '@mui/material/Card'

// Tailwind-safe color scheme mapping
const colorSchemes = {
  blue: {
    from: 'from-blue-50',
    to: 'to-blue-100',
    text: 'text-blue-700',
    iconBg: 'bg-blue-500/10 text-blue-600'
  },
  green: {
    from: 'from-green-50',
    to: 'to-green-100',
    text: 'text-green-700',
    iconBg: 'bg-green-500/10 text-green-600'
  },
  red: {
    from: 'from-red-50',
    to: 'to-red-100',
    text: 'text-red-700',
    iconBg: 'bg-red-500/10 text-red-600'
  },
  gray: {
    from: 'from-gray-50',
    to: 'to-gray-100',
    text: 'text-gray-700',
    iconBg: 'bg-gray-500/10 text-gray-600'
  },
  purple: {
    from: 'from-purple-50',
    to: 'to-purple-100',
    text: 'text-purple-700',
    iconBg: 'bg-purple-500/10 text-purple-600'
  },
  pink: {
    from: 'from-pink-50',
    to: 'to-pink-100',
    text: 'text-pink-700',
    iconBg: 'bg-pink-500/10 text-pink-600'
  }
}

const CustomCard = ({ color = 'blue', heading, icon: Icon, number }) => {
  const scheme = colorSchemes[color] || colorSchemes.blue

  return (
    <Card
      className={`w-72 p-6 rounded-2xl bg-gradient-to-br ${scheme.from} ${scheme.to} shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out border border-gray-100`}
    >
      <div className='flex justify-between items-center mb-6'>
        <div className={`${scheme.iconBg} p-3 rounded-xl flex items-center justify-center shadow-sm`}>
          <Icon size={28} />
        </div>
        <h3 className='ml-3 text-gray-800 font-semibold text-lg tracking-wide'>
          {heading}
        </h3>
      </div>

      <div className='text-center mt-2'>
        <span className={`font-extrabold text-5xl ${scheme.text} tracking-tight`}>{number}</span>
      </div>

      {/* Accent line for a premium look */}
      <div className={`h-1 mt-5 rounded-full ${scheme.iconBg}`}></div>
    </Card>
  )
}

export default CustomCard
