// MUI Imports
import Card from '@mui/material/Card'

const CustomCard = ({ color, heading, icon: Icon, number }) => {
  return (
    <Card
      className={`w-72 p-6 bg-gradient-to-br from-${color}-50 to-${color}-100 shadow-md hover:shadow-xl transition-all duration-300 ease-in-out rounded-2xl`}
    >
      <div className='flex justify-between items-center mb-6'>
        <div
          className={`bg-${color}-500/10 text-${color}-600 p-3 rounded-xl flex items-center justify-center shadow-sm`}
        >
          <Icon size={28} />
        </div>
        <h3 className='ml-3 text-gray-800 font-semibold text-lg tracking-wide'>{heading}</h3>
      </div>

      <div className='text-center mt-2'>
        <span className={`font-extrabold text-5xl text-${color}-700 tracking-tight`}>{number}</span>
      </div>
    </Card>
  )
}

export default CustomCard
