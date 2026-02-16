export default function Card() {
  return (
    <div className="w-[32%] bg-gray-100 border-[0.25rem] border-orange-500 rounded-2xl overflow-hidden flex flex-col shadow-lg">

      {/* Imagen */}
      <div className="w-full">
        <img
          src="https://static.vecteezy.com/system/resources/previews/001/882/528/non_2x/beautiful-landscape-pine-forest-with-mesmerizing-mountain-views-free-vector.jpg"
          alt="Red Heaven"
          className="w-full h-auto"
        />
      </div>

      {/* Contenido */}
      <div className="flex flex-col gap-[4%] p-[7%]">

        <h2 className="text-lg font-bold">
          Red Heaven
        </h2>

        <p className="text-gray-600 text-[80%] leading-relaxed line-clamp-3">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Voluptatibus quia, nulla! Maiores et perferendis eaque,
          exercitationem praesentium nihil.
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-[4%] mt-[5%]">
          <span className="bg-red-400 text-white px-[5%] py-[2%] rounded-full text-[70%] order-2">
            #frontendeverything
          </span>
          <span className="bg-red-400 text-white px-[5%] py-[2%] rounded-full text-[70%] order-1">
            #tailwind
          </span>
        </div>

      </div>
    </div>
  )
}
