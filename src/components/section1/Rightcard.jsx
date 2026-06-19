import { ArrowRight } from 'lucide-react'

const Rightcard = ({
  id,
  image,
  title,
  description
}) => {
  return (
    <div className="relative w-80 h-[500px] rounded-[2rem] overflow-hidden shrink-0">

      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      <div className="absolute inset-0 p-6 flex flex-col justify-between">

        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-semibold">
          {id}
        </div>

        <div>
          <p className="text-white mb-5">
            {description}
          </p>

          <div className="flex items-center justify-between">
            <button className="px-5 py-2 bg-blue-600 rounded-full text-white">
              {title}
            </button>

            <button className="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center">
              <ArrowRight
                size={18}
                className="text-white"
              />
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Rightcard