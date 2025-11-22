const Header = ({name}) =>{
    return(
        <>
        <div className="bg-pink-300 p-6 pl-15 shadow-md shadow-pink-500/50 flex flex-nowrap gap-190 text-pink-800 tracking-widest">
            <h1 className="text-4xl font-extrabold">LABYU MWAH MWAH</h1>
            <h2 className="text-3xl font-bold italic mt-1">{name}</h2>
        </div>
        </>
    )
}

export default Header;