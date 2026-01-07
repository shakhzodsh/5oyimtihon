let modalWrapper = document.querySelector('.modal-wrapper')
let modalInner = document.querySelector('.modal-inner')

let fileInput = document.getElementById('fileInput')
let profileImage = document.getElementById('profileImage')

let savedImage = localStorage.getItem('profileImage')
if (savedImage) {
	profileImage.src = savedImage
}
fileInput.addEventListener('change', function () {
	let file = this.files[0]
	if (file) {
		let reader = new FileReader()
		reader.onload = function (e) {
			profileImage.src = e.target.result
			localStorage.setItem('profileImage', e.target.result)
		}
		reader.readAsDataURL(file)
	}
})


let isUser = document.querySelector('.logined-user')
let findedUser = JSON.parse(localStorage.getItem('user'))

isUser.innerHTML = `${findedUser.firstName} ${findedUser.lastName}`

let teachers = JSON.parse(localStorage.getItem('teachers')) || []
let elTeacherTable = document.querySelector('.teachers-table')
let elTableHeading = document.querySelector('.table-heading')

let elSearchInput = document.querySelector('.search-input')

let teacherHeading = [
	'Image',
	'Name',
	'Subject',
	'Class',
	'Email address',
	'Gender',
	'Actions',
]
modalWrapper.addEventListener(
	'click',
	e => e.target.id == 'wrapper' && modalWrapper.classList.add('scale-0')
)

let elLogOutBtn = document.querySelector('.log-out')
elLogOutBtn.addEventListener('click', () => {
	modalWrapper.classList.remove('scale-0')
	modalInner.innerHTML = `
      <div class="w-[600px]">
          <h1 class="font-[Kumbh Sans] font-semibold mb-[20px] text-[35px] text-center">Do you want to go out?</h1>
          <div class="flex items-center justify-center gap-[20px]">
              <button onclick="handleCancel()" class="hover:opacity-[70%] duration-300 w-[48%] p-[8px] bg-[#509cdb] cursor-pointer text-white font-normal text-[25px] rounded-[35px]">No</button>
              <button onclick="handleSignOut()" class="hover:opacity-[70%] duration-300 w-[48%] p-[8px] bg-[#ff5a60] cursor-pointer text-white font-normal text-[25px] rounded-[35px]">Yes</button>
          </div>
      </div>
  `
})
function handleCancel() {
	modalWrapper.classList.add('scale-0')
}

function handleSignOut() {
	modalWrapper.classList.add('scale-0')
	setTimeout(() => {
		localStorage.clear()
		location.pathname = '/'
	}, 800)
}

function handleAddBtnClick() {
	modalWrapper.classList.remove('scale-0')
	modalInner.innerHTML = `
        <form autocomplete="off" class="add-teacher-form w-[1000px] flex gap-[60px]">
          <div class="w-[50%] flex flex-col gap-[36px]">
						<label class="flex flex-col w-full">
						<span class="">Full Name</span>
							<input name="fullName" class="py-[12px] pl-[10px] outline-none border-[0.5px] border-[#A7A7A7] rounded-[4px]" type="text" required placeholder="Full Name">
						</label>
						<label class="flex flex-col w-full">
						<span class="">Email address</span>
							<input name="email" class="py-[12px] pl-[10px] outline-none border-[0.5px] border-[#A7A7A7] rounded-[4px]" type="text" required placeholder="Email address">
						</label>
						<label class="flex flex-col w-full">
							<span class="">Subject</span>
							<select name="subject" class="w-full outline-none border-[0.5px] border-[#A7A7A7] rounded-[4px] appearance-none py-[12px] pl-[10px]">
                            <option value="Maths">Maths</option>
                            <option value="Physic">Physic</option>
														<option value="English">English</option>
              </select>
						</label>
						<label class="flex flex-col w-full">
							<span class="">About</span>
							<textarea name="about" placeholder="About" class="border-[0.5px] border-[#A7A7A7] outline-none rounded-[4px] py-[12px] pl-[10px]"></textarea>
						</label>
					</div>
					<div class="flex flex-col gap-[36px]">
						<label class="flex flex-col w-full">
							<span class="">Class</span>
							<select name="class" class="w-full outline-none border-[0.5px] border-[#A7A7A7] rounded-[4px] appearance-none py-[12px] pl-[10px]">
                            <option value="JSS 1">JSS 1</option>
                            <option value="JSS 2">JSS 2</option>
														<option value="JSS 3">JSS 3</option>
														<option value="JSS 4">JSS 4</option>
														<option value="JSS 5">JSS 5</option>
              </select>
						</label>
						<label class="flex flex-col w-full">
							<span class="">Gender</span>
							<select name="gender" class="w-full outline-none border-[0.5px] border-[#A7A7A7] rounded-[4px] appearance-none py-[12px] pl-[10px]">
                            <option value="0">Male</option>
                            <option value="1">Female</option>
              </select>
						</label>
						<label class="flex flex-col">
						<span class="">Age</span>
							<input name="age" class="py-[12px] pl-[10px] outline-none border-[0.5px] border-[#A7A7A7] rounded-[4px]" type="number" required placeholder="Age">
						</label>
						<label class="cursor-pointer">
                <input type="file" class="choose-file hidden"/>
                <div class="relative w-[100px] h-[100px]">
                    <img class="choose-img absolute w-full h-full hidden" src="" alt="choose img"/>
                    <p class="font-[Kumbh Sans] font-medium text-[18px] text-[#4F4F4F] text-start">Import Img</p>
                </div>
            </label>
						<button class="add-btn bg-[#509CDB] rounded-[4px] text-white py-[12px] rounded-[30px] font-[Kumbh Sans] font-semibold text-[16px] hover:opacity-[70%] duration-300">Save</button>
					</div>
        </form>
    `

	let elAddTeacherForm = document.querySelector('.add-teacher-form')
	let elChooseFile = document.querySelector('.choose-file')
	let elChooseImg = document.querySelector('.choose-img')
	let elSubmitBtn = document.querySelector('.add-btn')

	elChooseFile.addEventListener('change', function (evt) {
		let file = evt.target.files[0]
		if (file) {
			let reader = new FileReader()
			reader.onload = function () {
				elChooseImg.src = reader.result
				elChooseImg.classList.remove('hidden')
			}
			reader.readAsDataURL(file)
		}
	})

	elAddTeacherForm.addEventListener('submit', function (evt) {
		evt.preventDefault()
		let teacher = {
			id: teachers[teachers.length - 1]?.id
				? teachers[teachers.length - 1].id + 1
				: 1,
			fullName: evt.target.fullName.value,
			email: evt.target.email.value,
			subject: evt.target.subject.value,
			aboutTeacher: evt.target.about.value,
			class: evt.target.class.value,
			gender: evt.target.gender.value,
			age: evt.target.age.value,
			imgURL: elChooseImg.src,
		}
		teachers.push(teacher)
		localStorage.setItem('teachers', JSON.stringify(teachers))
		elSubmitBtn.innerHTML = `
            <img class="mx-auto scale-[1.2]" src="./images/loading.png" alt="Loading..." width="30" height="30"/>
        `
		setTimeout(() => {
			localStorage.setItem('teachers', JSON.stringify(teachers))
			modalWrapper.classList.add('scale-0')
			renderTeachers(teachers, elTeacherTable)
		}, 800)
	})
}

function renderHeading(arr, list) {
	list.innerHTML = null
	let elTR = document.createElement('tr')
	arr.forEach(item => {
		let elTH = document.createElement('th')
		elTH.className = 'text-center py-[17px]'
		elTH.textContent = item
		elTR.append(elTH)
	})
	list.append(elTR)
}
renderHeading(teacherHeading, elTableHeading)
renderTeachers(teachers, elTeacherTable)

function renderTeachers(arr, list) {
	list.innerHTML = null

	let elNoList = document.querySelector('.no-list')
	let elTableHeading = document.querySelector('.table-heading')

	if (arr.length === 0) {
		elNoList.classList.remove('hidden')
		elTableHeading.innerHTML = null
		return
	} else {
		elNoList.classList.add('hidden')
		renderHeading(teacherHeading, elTableHeading)
	}

	arr.forEach(item => {
		let elTr = document.createElement('tr')
		elTr.className = 'bg-white'
		elTr.innerHTML = `
									<td class="py-[17px] bg-white"> 
											<img class="mx-auto w-[50px] h-[50px] rounded-[40px]" src="${
												item.imgURL
											}" alt="Teacher img" width="110" height="41">
									</td>
									<td class="py-[17px] text-[20px] bg-white text-center">
													<span class="text-[18px]">${item.fullName}</span>
									</td>
									<td class="py-[17px] text-[20px] bg-white text-center">${item.subject}</td>
									<td class="py-[17px] text-[20px] bg-white text-center">${item.class}</td>
									<td class="py-[17px] text-[20px] bg-white text-center">${item.email}</td>
									<td class="py-[17px] text-[20px] bg-white text-center">${
										item.gender == '0' ? 'Male' : 'Female'
									}</td>
									<td class="py-[17px] bg-white text-center">
											<button onclick="handleUpdateTeacher(${item.id})" class="cursor-pointer">
													<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
															<path d="M2.75012 15.8125V19.2499H6.18752L16.3255 9.11191L12.8881 5.67234L2.75012 15.8125ZM18.9847 6.45268C19.0697 6.36793 19.1372 6.26722 19.1832 6.15635C19.2292 6.04547 19.2529 5.9266 19.2529 5.80655C19.2529 5.6865 19.2292 5.56763 19.1832 5.45675C19.1372 5.34588 19.0697 5.24517 18.9847 5.16041L16.8396 3.01529C16.7548 2.93027 16.6541 2.86281 16.5432 2.81679C16.4323 2.77076 16.3135 2.74707 16.1934 2.74707C16.0734 2.74707 15.9545 2.77076 15.8436 2.81679C15.7328 2.86281 15.632 2.93027 15.5473 3.01529L13.8697 4.69827L17.3071 8.13026L18.9847 6.45268Z" fill="#3F8C8E"/>
													</svg>
											</button>
											<button onclick="handleDeleteTeacher(${
												item.id
											})" class="cursor-pointer ml-[10px]">
													<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
															<path d="M11 1.57129C11.8064 1.57129 12.5818 1.8812 13.1661 2.43693C13.7503 2.99266 14.0986 3.75168 14.139 4.557L14.1429 4.71415H18.0715C18.2717 4.71437 18.4643 4.79105 18.61 4.92853C18.7556 5.066 18.8432 5.25389 18.8549 5.45381C18.8667 5.65373 18.8016 5.85059 18.6731 6.00416C18.5446 6.15773 18.3622 6.25642 18.1634 6.28007L18.0715 6.28557H17.4044L16.4772 17.7201C16.4174 18.4579 16.0821 19.1462 15.5379 19.648C14.9937 20.1499 14.2805 20.4285 13.5402 20.4284H8.45981C7.71955 20.4285 7.00639 20.1499 6.46219 19.648C5.91799 19.1462 5.58263 18.4579 5.52281 17.7201L4.59488 6.28557H3.9286C3.73615 6.28555 3.5504 6.21489 3.40659 6.08701C3.26278 5.95913 3.1709 5.78291 3.14838 5.59179L3.14288 5.49986C3.14291 5.30741 3.21356 5.12167 3.34145 4.97785C3.46933 4.83404 3.64554 4.74216 3.83667 4.71965L3.9286 4.71415H7.85717C7.85717 3.88061 8.18829 3.08121 8.77769 2.49181C9.36709 1.90241 10.1665 1.57129 11 1.57129ZM9.23217 8.83915C9.08977 8.83915 8.95219 8.89072 8.84487 8.98432C8.73755 9.07792 8.66775 9.20721 8.64838 9.34829L8.64288 9.42843V15.7141L8.64838 15.7943C8.66779 15.9353 8.7376 16.0646 8.84492 16.1581C8.95224 16.2517 9.0898 16.3032 9.23217 16.3032C9.37454 16.3032 9.5121 16.2517 9.61942 16.1581C9.72673 16.0646 9.79655 15.9353 9.81595 15.7943L9.82145 15.7141V9.42843L9.81595 9.34829C9.79659 9.20721 9.72679 9.07792 9.61947 8.98432C9.51215 8.89072 9.37457 8.83915 9.23217 8.83915ZM12.7679 8.83915C12.6255 8.83915 12.4879 8.89072 12.3806 8.98432C12.2733 9.07792 12.2035 9.20721 12.1841 9.34829L12.1786 9.42843V15.7141L12.1841 15.7943C12.2035 15.9353 12.2733 16.0646 12.3806 16.1581C12.4879 16.2517 12.6255 16.3032 12.7679 16.3032C12.9103 16.3032 13.0478 16.2517 13.1551 16.1581C13.2624 16.0646 13.3323 15.9353 13.3517 15.7943L13.3572 15.7141V9.42843L13.3517 9.34829C13.3323 9.20721 13.2625 9.07792 13.1552 8.98432C13.0479 8.89072 12.9103 8.83915 12.7679 8.83915ZM11 3.14272C10.6036 3.14259 10.2217 3.29232 9.93102 3.56189C9.64032 3.83146 9.46226 4.20095 9.43253 4.59629L9.4286 4.71415H12.5715L12.5675 4.59629C12.5378 4.20095 12.3597 3.83146 12.069 3.56189C11.7783 3.29232 11.3965 3.14259 11 3.14272Z" fill="#FF0202"/>
													</svg>
											</button>
											<button onclick="handleMoreBtnClick(${
												item.id
											})" class="ml-[10px] cursor-pointer">
												<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" class="bi bi-three-dots" viewBox="0 0 16 16">
  												<path d="M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3"/>
												</svg>
											</button>
									</td>   
							`
		list.append(elTr)
	})
}

let handleDeleteTeacher = id => {
	modalWrapper.classList.remove('scale-0')
	modalInner.innerHTML = `
			<div class="w-[600px]">
					<h1 class="font-[Kumbh Sans] font-bold mb-[20px] text-[35px] text-center">Do you want to delete?</h1>
					<div class="flex items-center justify-center gap-[20px]">
							<button onclick="handleCancel()" class="hover:opacity-[70%] duration-300 w-[48%] p-[8px] bg-[#509cdb] cursor-pointer text-white font-[Kumbh Sans] font-normal text-[25px] rounded-[35px]">No</button>
							<button onclick="deleteTeacher(${id})" class="hover:opacity-[70%] duration-300 w-[48%] p-[8px] bg-[#ff5a60] cursor-pointer text-white font-[Kumbh Sans] font-normal text-[25px] rounded-[35px]">Yes</button>
					</div>
			</div>
	`
}
function deleteTeacher(id) {
	let deleteId = teachers.findIndex(item => item.id == id)
	teachers.splice(deleteId, 1)
	renderTeachers(teachers, elTeacherTable)
	modalWrapper.classList.add('scale-0')
	localStorage.setItem('teachers', JSON.stringify(teachers))
}

function handleUpdateTeacher(id) {
	let findedObj = teachers.find(item => item.id == id)
	modalWrapper.classList.remove('scale-0')
	modalInner.innerHTML = `
        <form autocomplete="off" class="add-teacher-form w-[1000px] flex gap-[60px]">
          <div class="w-[50%] flex flex-col gap-[36px]">
						<label class="flex flex-col w-full">
						<span class="">Full Name</span>
							<input value="${
								findedObj.fullName
							}" name="fullName" class="py-[12px] pl-[10px] outline-none border-[0.5px] border-[#A7A7A7] rounded-[4px]" type="text" required placeholder="Full Name">
						</label>
						<label class="flex flex-col w-full">
						<span class="">Email address</span>
							<input value="${
								findedObj.email
							}" name="email" class="py-[12px] pl-[10px] outline-none border-[0.5px] border-[#A7A7A7] rounded-[4px]" type="text" required placeholder="Email address">
						</label>
						<label class="flex flex-col w-full">
							<span class="">Subject</span>
							<select name="subject" class="w-full outline-none border-[0.5px] border-[#A7A7A7] rounded-[4px] appearance-none py-[12px] pl-[10px]">
                            <option value="Maths" ${
															findedObj.subject === 'Maths' ? 'selected' : ''
														}>Maths</option>
                            <option value="Physic" ${
															findedObj.subject === 'Physic' ? 'selected' : ''
														}>Physic</option>
                      <option value="English" ${
												findedObj.subject === 'English' ? 'selected' : ''
											}>English</option>
              </select>
						</label>
						<label class="flex flex-col w-full">
							<span class="">About</span>
							<textarea name="about" placeholder="About" class="border-[0.5px] border-[#A7A7A7] outline-none rounded-[4px] py-[12px] pl-[10px]">${
								findedObj.aboutTeacher
							}</textarea>
						</label>
					</div>
					<div class="flex flex-col gap-[36px]">
						<label class="flex flex-col w-full">
							<span class="">Class</span>
							<select name="class" class="w-full outline-none border-[0.5px] border-[#A7A7A7] rounded-[4px] appearance-none py-[12px] pl-[10px]">
                            <option value="JSS 1" ${
															findedObj.class === 'JSS 1' ? 'selected' : ''
														}>JSS 1</option>
														<option value="JSS 2" ${
															findedObj.class === 'JSS 2' ? 'selected' : ''
														}>JSS 2</option>
														<option value="SS 3"  ${
															findedObj.class === 'JSS 3' ? 'selected' : ''
														}>JSS 3</option>
														<option value="JSS 4" ${
															findedObj.class === 'JSS 4' ? 'selected' : ''
														}>JSS 4</option>
														<option value="JSS 5" ${
															findedObj.class === 'JSS 5' ? 'selected' : ''
														}>JSS 5</option>
              </select>
						</label>
						<label class="flex flex-col w-full">
							<span class="">Gender</span>
							<select name="gender" class="w-full outline-none border-[0.5px] border-[#A7A7A7] rounded-[4px] appearance-none py-[12px] pl-[10px]">
										<option value="0" ${findedObj.gender === '0' ? 'selected' : ''}>Male</option>
										<option value="1" ${findedObj.gender === '1' ? 'selected' : ''}>Female</option>
              </select>
						</label>
						<label class="flex flex-col">
						<span class="">Age</span>
							<input value="${
								findedObj.age
							}" name="age" class="py-[12px] pl-[10px] outline-none border-[0.5px] border-[#A7A7A7] rounded-[4px]" type="number" required placeholder="Age">
						</label>
						<label class="cursor-pointer">
                <input type="file" class="choose-file hidden"/>
                <div class="relative w-[100px] h-[100px]">
                    <img class="choose-img absolute w-full h-full hidden" src="${
											findedObj.imgURL
										}" alt="choose img"/>
                    <p class="font-[Kumbh Sans] font-medium text-[18px] text-[#4F4F4F] text-start">Import Img</p>
                </div>
            </label>
						<button class="add-btn bg-[#509CDB] rounded-[4px] text-white py-[12px] rounded-[30px] font-[Kumbh Sans] font-semibold text-[14px] hover:opacity-[70%] duration-300">Update</button>
					</div>
        </form>
    `

	let elUpdateTeacherForm = document.querySelector('.add-teacher-form')
	let elChooseFile = document.querySelector('.choose-file')
	let elChooseImg = document.querySelector('.choose-img')
	let elSubmitBtn = document.querySelector('.add-btn')

	elChooseFile.addEventListener('change', function (evt) {
		let file = evt.target.files[0]
		if (file) {
			let reader = new FileReader()
			reader.onload = function () {
				elChooseImg.src = reader.result
				elChooseImg.classList.remove('hidden')
			}
			reader.readAsDataURL(file)
		}
	})

	elUpdateTeacherForm.addEventListener('submit', function (evt) {
		evt.preventDefault()
		;(findedObj.fullName = evt.target.fullName.value),
			(findedObj.email = evt.target.email.value),
			(findedObj.subject = evt.target.subject.value),
			(findedObj.aboutTeacher = evt.target.about.value),
			(findedObj.class = evt.target.class.value),
			(findedObj.gender = evt.target.gender.value),
			(findedObj.age = evt.target.age.value),
			(findedObj.imgURL = elChooseImg.src),
			localStorage.setItem('teachers', JSON.stringify(teachers))
		elSubmitBtn.innerHTML = `
            <img class="mx-auto scale-[1.2]" src="./images/loading.png" alt="Loading..." width="30" height="30"/>
        `
		setTimeout(() => {
			elSubmitBtn.innerHTML = `Update`
			setTimeout(() => {
				modalWrapper.classList.add('scale-0')
				renderTeachers(teachers, elTeacherTable)
			}, 800)
		}, 1000)
	})
}

elSearchInput.addEventListener('input', function (e) {
	let searchValue = e.target.value.toLowerCase()

	let filteredTeachers = teachers.filter(
		teacher =>
			teacher.fullName.toLowerCase().includes(searchValue) ||
			teacher.email.toLowerCase().includes(searchValue)
	)

	renderTeachers(filteredTeachers, elTeacherTable)
})

function handleMoreBtnClick(id) {
	let findedObj = teachers.find(item => item.id == id)

	modalWrapper.classList.remove('scale-0')
	modalInner.innerHTML = `
		<div class="flex justify-between items-center w-[1000px] bg-white p-[20px] rounded-[20px]">
			<div class="flex flex-col items-center text-center w-[50%]">
				<img class="w-[150px] h-[150px] rounded-full object-cover" src="${
					findedObj.imgURL
				}" alt="" />
				<h2 class="font-[Kumbh Sans] font-bold text-[16px] text-[#1A1A1A] mt-[10px] mb-[5px]">${
					findedObj.fullName
				}</h2>
				<p class="font-[Kumbh Sans] font-medium text-[14px] text-[#4F4F4F]">${
					findedObj.email
				}</p>
				<div class="flex gap-[25px] mt-[40px]">
					<a href="#">
						<img src="../images/modalstudents.png" alt="Modal students logo image">
					</a>
					<a href="#">
						<img src="../images/modalphone.png" alt="Modal phone logo image">
					</a>
					<a href="#">
						<img src="../images/modalemail.png" alt="Modal email logo image">
					</a>
				</div>
			</div>
			<div class="w-[50%]">
				<h3 class="font-[Kumbh Sans] font-semibold text-[16px] text-[#1A1A1A] mb-[10px]">About</h3>
				<p class="font-[Kumbh Sans] font-medium text-[16px] leading-[21px] text-[#A7A7A7] mb-[20px]">${
					findedObj.aboutTeacher
				}</p>
				<div class="flex gap-[50px]">
					<div class="space-y-[20px]">
								<div class="flex flex-col gap-[7px]">
								<strong class="font-[Kumbh Sans] font-semibold text-[16px] text-[#1A1A1A]">Subject</strong>
								<p class="font-[Kumbh Sans] font-medium text-[16px] text-[#A7A7A7]">${
									findedObj.subject
								}</p>
								</div>
								<div class="flex flex-col gap-[7px]">
								<strong class="font-[Kumbh Sans] font-semibold text-[16px] text-[#1A1A1A]">Class</strong>
								<p class="font-[Kumbh Sans] font-medium text-[16px] text-[#A7A7A7]">${
									findedObj.class
								}</p>
								</div>
					</div>
					<div class="space-y-[20px]">
							<div class="flex flex-col gap-[7px]">
							<strong class="font-[Kumbh Sans] font-semibold text-[16px] text-[#1A1A1A]">Age</strong>
							<p class="font-[Kumbh Sans] font-medium text-[16px] text-[#A7A7A7]"> ${
								findedObj.age
							}</p>
							</div>
							<div class="flex flex-col gap-[7px]">
							<strong class="font-[Kumbh Sans] font-semibold text-[16px] text-[#1A1A1A]">Gender</strong>
							<p class="font-[Kumbh Sans] font-medium text-[16px] text-[#A7A7A7]">${
								findedObj.gender == 0 ? 'Male' : 'Female'
							}</p>
							</div>
					</div>
				</div>
			</div>
		</div>
	`
}