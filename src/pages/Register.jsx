import { useForm, Controller } from "react-hook-form";
import { toast } from "react-toastify";

function Register() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm(); 

  const handleRegister = (data) => {
    toast.success('Register successfull!');
    if (data) {
      alert(`You are registered to attend the conference as:
        Name: ${data.name} 
        Email: ${data.email}
        Phone: ${data.phone}
        Country: ${data.country}
        Gender: ${data.gender} 
      `);
    }
    reset();
  };

  return (
    <div className="bg-blue-200 relative min-h-dvh py-20 mx-auto flex flex-col justify-center">
        <form
          className="bg-white w-70 p-5 pt-2 mx-auto rounded-lg"
          autoComplete="off"
          onSubmit={handleSubmit(handleRegister)}
        >
          <h2 className="text-blue-900 mb-3 text-2xl text-center font-medium">
            Register
          </h2>
          <div className="block pb-1">
            <label className="block text-sm text-left" htmlFor="name">
              Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              className="w-60 px-2 pt-0.5 pb-1.5 bg-gray-50 mx-auto border border-gray-300 text-gray-900 text-sm rounded-md block"
              {...register("name", {
                required: "name is required.",
                pattern: {
                  value: /^[a-zA-Z\s]+$/,
                  message: "name is not valid.",
                },
              })}
            />
            <small className="text-red-500 font-semibold">
              {errors.username && (
                <p className="errorMsg">{errors.name.message}</p>
              )}
            </small>
          </div>
          <div className="block pb-1">
            <label className="block text-sm text-left" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              className="w-60 px-2 pt-0.5 pb-1.5 bg-gray-50 mx-auto border border-gray-300 text-gray-900 text-sm rounded-md block"
              {...register("email", {
                required: "Email is required.",
                pattern: {
                  value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                  message: "Email is not valid.",
                },
              })}
            />
            <small className="text-red-500 font-semibold">
              {errors.email && <p className="errorMsg">{errors.email.message}</p>}
            </small>
          </div>
          <div className="block pb-1">
            <label className="block text-sm text-left" htmlFor="phone">
              Phone
            </label>
            <input
              type="text"
              name="phone"
              id="phone"
              className="w-60 px-2 pt-0.5 pb-1.5 bg-gray-50 mx-auto border border-gray-300 text-gray-900 text-sm rounded-md block"
              {...register("phone", {
                required: "Phone is required.",
                pattern: {
                  value: '',
                  message: "Phone is not valid.",
                },
              })}
            />
            <small className="text-red-500 font-semibold">
              {errors.phone && <p className="errorMsg">{errors.phone.message}</p>}
            </small>
          </div>
          <div className="block pb-1">
            <label className="block text-sm text-left" htmlFor="country">
              Country
            </label>
            <input
              type="text"
              name="country"
              id="country"
              className="w-60 px-2 pt-0.5 pb-1.5 bg-gray-50 mx-auto border border-gray-300 text-gray-900 text-sm rounded-md block"
              {...register("country", {
                required: "Country is required.",
                pattern: {
                  value: /^[a-zA-Z\s]+$/,
                  message: "Country is not valid.",
                },
              })}
            />
            <small className="text-red-500 font-semibold">
              {errors.country && <p className="errorMsg">{errors.country.message}</p>}
            </small>
          </div>
          <div className="block pb-1">
            <label className="block text-sm text-left" htmlFor="gender">Gender</label>
            <Controller
              name="gender"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <select 
                  {...field}
                  className="w-60 px-2 pt-0.5 pb-1.5 bg-gray-50 mx-auto border border-gray-300 text-gray-900 text-sm rounded-md block"
                >
                  <option value="">Select one</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                </select> 
              )}
            />
            {errors.fields && (
              <small className="errorMsg text-red-400 font-medium">
                This is a required field.
              </small>
            )}
          </div>
          <div className="block pt-3">
            <button
              className="w-60 text-white text-center bg-blue-600 mx-auto py-2 font-medium rounded-md text-sm block"
              type="submit"
            >
              Register
            </button>
          </div>
        </form>
      </div>  
  );
}

export default Register;
