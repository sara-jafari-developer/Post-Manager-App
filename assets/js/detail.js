var loading = document.getElementById('loadingBox')
const params = new URLSearchParams(window.location.search);

async function getCommets() {
    const post_id = params.get("post_id");

    try {
        let response = await fetch('https://jsonplaceholder.typicode.com/posts/' + post_id + '/comments')

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`)
        }

        let data = await response.json()
        createCommetCards(data)
        loading.classList.add('d-none')

    } catch (error) {
        loading.classList.add('d-none')
        console.error('Fetch Error:', error);
    }
}

function createCommetCards(comments) {
    let commentsHtml = ''
    comments.forEach(comment => {
        commentsHtml += `<div class="col-12 mb-4">
                    <div class="post-card p-4 h-100 d-flex flex-column">
                        <div class="d-flex justify-content-between align-items-start mb-3">
                            <div>${comment.email}</div>
                        </div>
                        <h5 class="fw-bold mb-3 title-clamp">${comment.name}</h5>
                        <p class="body-clamp flex-grow-1 mb-3">${comment.body}</p>
                    </div>
                </div>`
    });


    document.getElementById('commentBox').innerHTML = commentsHtml
}

async function getPost() {
    const post_id = params.get("post_id");

    try {
        let response = await fetch('https://jsonplaceholder.typicode.com/posts/' + post_id)

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`)
        }

        let data = await response.json()
        console.log(data);
        renderPost(data)

        loading.classList.add('d-none')

    } catch (error) {
        loading.classList.add('d-none')
        console.error('Fetch Error:', error);
    }
}

function renderPost(post) {
    document.getElementById('post-title').innerHTML = post.title
    document.getElementById('post-body').innerHTML = post.body
}

getPost()
getCommets()
