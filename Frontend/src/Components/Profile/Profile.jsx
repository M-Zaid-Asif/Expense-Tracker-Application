const Profile = () => {
  return (
    <>
      <h2 className="text-2xl font-semibold my-3 text-center">Your Profile</h2>
      <div className="border flex flex-col w-[80%] mx-auto p-2">
        <h3 className="text-xl font-semibold">Personal Details</h3>
        <section  className="flex flex-col justify-center items-center gap-2 p-2">
          <div className="flex flex-col sm:flex-row gap-2">
            <p>Username: Jose Mourinho</p>
            <p>Email: jose@gmail.com</p>
          </div>
          <button className="bg-gray-800 font-bold text-white  w-50 py-0.5 rounded-md cursor-pointer">
            Change Information
          </button>
        </section>
      </div>
    </>
  );
};

export default Profile;
