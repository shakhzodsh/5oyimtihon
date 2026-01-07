let elForm = document.querySelector('.register-form')

elForm.addEventListener('submit', function (e) {
	e.preventDefault()

	let data = {
		id: passwords.length + 1,
		firstName: e.target.firstName.value,
		lastName: e.target.lastName.value,
		username: e.target.username.value,
		password: e.target.password.value,
	}

	passwords.push(data)
	localStorage.setItem('passwords', JSON.stringify(passwords))

	elForm.lastElementChild.innerHTML = `
		<img class="w-[25px] h-[25px] scale-[1.4] mx-auto" src="./images/loading.png" alt="Loading..." width="30" height="30">
	`

	setTimeout(() => {
		elForm.lastElementChild.innerHTML = `Sign up`
		setTimeout(() => {
			location.pathname = './index.html'
		}, 600)
	}, 1000)
})
