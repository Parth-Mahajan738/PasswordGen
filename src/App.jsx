import { useCallback, useState, useEffect, useRef } from 'react'

function App() {
	const [length, setLength] = useState(8)
	const [number, setNumbers] = useState(false)
	const [char, setChar] = useState(false)
	const [password, setPassword] = useState("");

	const passwordGenerator = useCallback(() => {
		let pass = ""
		let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
		if (number) str += "0123456789"
		if (char) str += "/._$?-@%#!&";

		for (let i = 1; i <= length; i++) {
			let charIndex = Math.floor(Math.random() * str.length)
			pass += str.charAt(charIndex)
		}

		setPassword(pass)
	}, [length, number, char, setPassword])

	const copyPassword = () => {
		copyRef.current.select()
		document.execCommand("copy")
	}

	useEffect(() => {
		passwordGenerator()
	}, [length, number, char, passwordGenerator])

	return (
		<>
			<div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-8 my-8 text-orange-500 bg-gray-700'>
				<h1 className='text-white text-center my-3'>Password Generator</h1>
				<div className='flex shadow rounded-lg overflow-hidden mb-4'>
					<input type="text" value={password} readOnly className='outline-none w-full px-3 py-2' ref={copyRef}/>
					<button className='outline-none bg-blue-700 text-white px-3 py-2' onClick={copyPassword}>copy</button>
				</div>
				<div className='flex text-sm gap-x-2'>
					<div className='flex items-center gap-x-1'>
						<input type="range" min={8} max={32} value={length} onChange={(e) => setLength(e.target.value)} className='cursor-pointer' />
						<label>Length: {length}</label>
					</div>
					<div className='flex items-center gap-x-1'>
						<input type="checkbox" defaultChecked={number} id="numberInput" onChange={() => setNumbers((prev) => !prev)} className='cursor-pointer' />
						<label htmlFor="numberInput">Numbers</label>
					</div>
					<div className='flex items-center gap-x-1'>
						<input type="checkbox" defaultChecked={char} id="charInput" onChange={() => setChar((prev) => !prev)} className='cursor-pointer' />
						<label htmlFor="charInput">Special</label>
					</div>
				</div>
			</div>
		</>
	)
}

export default App