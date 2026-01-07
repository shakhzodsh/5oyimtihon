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
