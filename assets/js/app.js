document.getElementById('date').innerHTML = dateToday()
var loading = document.getElementById('loadingBox')
var searchInput = document.getElementById('searchInput')
var addPostSection = document.getElementById('addPostSection')
searchInput.addEventListener('input', filterPosts)
var addPostBtn = document.getElementById('addPostBtn')
addPostBtn.addEventListener('click', showSection)
var closeBtn = document.getElementById('closePostBtn')
closeBtn.addEventListener('click', closeSection)
document.getElementById('addBtn').addEventListener('click', createPost)
addPostSection.addEventListener('submit', createPost)
var posts = []

async function getPosts() {
  try {
    let response = await fetch('https://jsonplaceholder.typicode.com/posts')

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`)
    }

    let data = await response.json()
    posts = data
    creatPostCards(data)

    loading.classList.add('d-none')


  } catch (error) {
    loading.classList.add('d-none')
    console.error('Fetch Error:', error);
  }
}

getPosts()

function creatPostCards(posts) {
  let postHtml = ''
  posts.forEach(post => {
    postHtml += `
          <div class="col-md-6 col-xl-4">
              <div class="post-card p-4 h-100 d-flex flex-column">
                  <div class="d-flex justify-content-between align-items-start mb-3">
                      <div class="post-id-badge">${post.id}</div>
                      <button class="btn btn-sm btn-danger-soft" onclick="deletePost(${post.id})">Delete</button>
                  </div>
                  <h5 class="fw-bold mb-3 title-clamp">${post.title}</h5>
                  <p class="body-clamp flex-grow-1 mb-3">${post.body}</p>
                  <div class="mt-auto pt-2 border-top border-white border-opacity-10 d-flex justify-content-between">
                      <small class="text-light">User ID: ${post.userId}</small>
                       <a class="btn btn-sm btn-success" href='detail.html?post_id=${post.id}'>View Details</a>

                  </div>
              </div>
          </div>`
  });

  document.getElementById('postsRow').innerHTML = postHtml

}

function filterPosts() {
  let inputVal = searchInput.value.toLowerCase().trim()

  let postFilter = posts.filter(post => {
    return post.title.toLowerCase().includes(inputVal) || post.body.toLowerCase().includes(inputVal)
  })

  creatPostCards(postFilter)
}

function dateToday() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  })
}

function showSection() {
  addPostBtn.style.display = 'none'
  closeBtn.classList.replace('d-none', 'd-block')
  addPostSection.classList.replace('d-none', 'd-block')

  setTimeout(() => {
    addPostSection.style.opacity = "1"
    addPostSection.style.transform = "translateY(0)"
  }, 10)
}

function closeSection() {
  addPostSection.style.opacity = "0"
  addPostSection.style.transform = "translateY(-15px)"

  setTimeout(() => {
    addPostSection.classList.replace('d-block', 'd-none')
  }, 300)
  
  addPostBtn.style.display = 'block'
  closeBtn.classList.replace('d-block', 'd-none')
}

async function createPost(e) {
  e.preventDefault()

  try {
    let obj = {
      title: document.getElementById('titleInput').value,
      body: document.getElementById('bodyInput').value,
      userId: 1
    }

    let validationErrorResult = validationError(obj)

    if (validationErrorResult) {
      return false;
    }

    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(obj)
    })

    const data = await response.json()
    posts.push(data)
    creatPostCards(posts)
    scrollToEnd()
    document.getElementById('titleInput').value = ''
    document.getElementById('bodyInput').value = ''

  } catch (error) {
    console.error("Error:", error)
  }
}

function validationError(obj) {
  document.querySelectorAll('span.error_text').forEach(span => {
    span.innerHTML = '';
  });

  let hasError = false

  const titleReges = /^[a-zA-Z0-9\s.,!?'"-]{3,100}$/
  if (!titleReges.test(obj.title)) {
    document.querySelector('span[data-field=title]').innerHTML = 'title is require'
    hasError = true
  }

  const bodyRegex = /^[a-zA-Z0-9\s.,!?'"-]{5,500}$/
  if (!bodyRegex.test(obj.body)) {
    document.querySelector('span[data-field=body]').innerHTML = 'body is require'
    hasError = true
  }

  return hasError
}

function scrollToEnd() {
  window.scrollTo({
    top: document.body.scrollHeight,
    behavior: "smooth"
  });
}

function scrollToUp() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

async function deletePost(post_id) {
  try {
    let response = await fetch('https://jsonplaceholder.typicode.com/posts/' + post_id, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`)
    }

    const data = await response.json()

    posts = posts.filter(post => {
      return post.id !== post_id
    })

    creatPostCards(posts)


  } catch (error) {
    console.error('Fetch Error:', error);
  }
}