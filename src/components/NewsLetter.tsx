export function Newsletter() {
  return (
    <div className="pb-3">
      <div className="bg-gray-100 py-2 px-4 mb-3">
        <h3 className="m-0 font-bold">Newsletter</h3>
      </div>
      <div className="bg-gray-100 text-center p-4 mb-3">
        <p>
          Aliqu justo et labore at eirmod justo sea erat diam dolor diam vero
          kasd
        </p>
        <div className="w-full">
          <div className="flex">
            <input
              type="text"
              className="form-control flex-1 px-3 py-2 border border-gray-300"
              placeholder="Your Email"
            />
            <button className="bg-blue-600 text-white px-4 py-2">
              Sign Up
            </button>
          </div>
        </div>
        <small className="text-gray-500">Sit eirmod nonumy kasd eirmod</small>
      </div>
    </div>
  );
}
