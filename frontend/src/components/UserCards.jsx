const UserCards = ({ users }) => {
    return (
        <div>
            {users.map((user, index) => (
                <div key={index} className="bg-white p-4 mb-4 rounded-lg shadow-md border border-pink-300">
                    <h3 className="text-pink-800 font-bold tracking-widest text-xl">Name: {user.name}</h3>
                    <h3 className="text-pink-800 font-bold tracking-widest text-xl">Email: {user.email}</h3>
                    <h3 className="text-pink-800 font-bold tracking-widest text-xl">Password: {user.password}</h3>
                </div>
            ))}
        </div>
    );
}

export default UserCards;