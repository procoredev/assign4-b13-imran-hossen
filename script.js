

let interviewList = [];
let rejectedList = [];
let currentStatus = 'all'



let total = document.getElementById("total");
let interviewCount = document.getElementById("interviewCount");
let rejectedCount = document.getElementById("rejectedCount");

// console.log(total);

// const allFilterBtn = document.getElementById('all-filter-btn');
const allFilterBtn = document.getElementById('all-filter-btn');
const interviewFilterBtn = document.getElementById('interview-filter-btn');
const rejectedFilterBtn = document.getElementById('rejected-filter-btn');

const allCardSection = document.getElementById('allCards');
const mainContainer = document.querySelector('main');
const filterSection = document.getElementById('filtered-section')
// onst filterSection = document.getElementById('filtered-section')
// console.log(mainContainer);



function calculateCount() {
    total.innerText = allCardSection.children.length //3
    interviewCount.innerText = interviewList.length
    rejectedCount.innerText = rejectedList.length
    }

calculateCount() 

function toggleStyle(id){
    // console.log("click", id);
    // allFilterBtn.classList.remove('bg-black', 'text-white')
    allFilterBtn.classList.remove('bg-green-600', 'text-white')
    interviewFilterBtn.classList.remove('bg-green-600', 'text-white')
    rejectedFilterBtn.classList.remove('bg-green-600', 'text-white')


    allFilterBtn.classList.add('bg-white', 'text-black')
    interviewFilterBtn.classList.add('bg-white', 'text-black')
    rejectedFilterBtn.classList.add('bg-white', 'text-black')

    // selected.classList.remove('bg-gray-300', 'text-black')
    // selected.classList.add('bg-black', 'text-white')

   
    const selected = document.getElementById(id)

    currentStatus = id
    console.log(currnetStatus);
    
    selected.classList.add('bg-green-600', 'text-white')
    selected.classList.remove('bg-white', 'text-black')

    if (id == 'interview-filter-btn'){
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden');
        renderInterview()
    } else if (id == 'all-filter-btn') {
        allCardSection.classList.remove('hidden');
        filterSection.classList.add('hidden');
    }else if (id == 'rejected-filter-btn') {
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden')
        renderRejected()
    }

    //  if (id == 'thriving-filter-btn') {
    //     allCardSection.classList.add('hidden');
    //     filterSection.classList.remove('hidden')
    //     renderThriving()
    // } else if (id == 'all-filter-btn') {
    //     allCardSection.classList.remove('hidden');
    //     filterSection.classList.add('hidden')
    // } else if (id == 'struggling-filter-btn') {
    //     allCardSection.classList.add('hidden');
    //     filterSection.classList.remove('hidden')
    //     renderStruggling()
    // }
}


mainContainer.addEventListener('click', function(event){

    
if(event.target.classList.contains('interview-btn')){
    // const parenNode = event.target.parentNode.parentNode;
const parenNode = event.target.parentNode.parentNode;

// const plantName = parenNode.querySelector('.plantName').innerText
const mobileName = parenNode.querySelector('.mobileName').innerText
const reactName = parenNode.querySelector('.reactName').innerText
const jobcatagory = parenNode.querySelector('.jobcatagory').innerText
const jobTime = parenNode.querySelector('.jobTime').innerText
const jobSalary = parenNode.querySelector('.jobSalary').innerText
const status = parenNode.querySelector('.status').innerText
const notes = parenNode.querySelector('.notes').innerText

console.log(mobileName, reactName, jobcatagory, jobTime, jobSalary, status, notes);

parenNode.querySelector('.status').innerText = 'interview'

const cardInfo = {
           mobileName,
           reactName,
           jobcatagory,
           jobTime, 
           jobSalary,
           status: 'interview', 
           notes

    }
    console.log(cardInfo)




const jobExist = interviewList.find(item => item.mobileName == cardInfo.mobileName)



 
        if(!jobExist) {
            interviewList.push(cardInfo)
        }
        calculateCount();
        rejectedList = rejectedList.filter(item => item.interviewName != cardInfo.interviewName)

          if (currentStatus == "interview-filter-btn") {
            renderInterview();
       
        calculateCount();
} 
}

      else if(event.target.classList.contains('rejected-btn')){
    // const parenNode = event.target.parentNode.parentNode;
const parenNode = event.target.parentNode.parentNode;

// const plantName = parenNode.querySelector('.plantName').innerText
const mobileName = parenNode.querySelector('.mobileName').innerText
const reactName = parenNode.querySelector('.reactName').innerText
const jobcatagory = parenNode.querySelector('.jobcatagory').innerText
const jobTime = parenNode.querySelector('.jobTime').innerText
const jobSalary = parenNode.querySelector('.jobSalary').innerText
const status = parenNode.querySelector('.status').innerText
const notes = parenNode.querySelector('.notes').innerText

console.log(mobileName, reactName, jobcatagory, jobTime, jobSalary, status, notes);

parenNode.querySelector('.status').innerText = 'rejected'

const cardInfo = {
           mobileName,
           reactName,
           jobcatagory,
           jobTime, 
           jobSalary,
           status: 'rejected', 
           notes

    }
    console.log(cardInfo)



    calculateCount();
const jobExist = rejectedList.find(item => item.mobileName == cardInfo.mobileName)




        if(!jobExist) {
            rejectedList.push(cardInfo)
        }
        
interviewList = interviewList.filter(item => item.mobileName != cardInfo.mobiletName)
// thrivingList = thrivingList.filter(item => item.plantName != cardInfo.plantName)
if (currentStatus == "rejected-filter-btn") {
            renderRejected();
       
        calculateCount();
}

 if (currentStatus == "interview-filter-btn") {
            renderInterview();
        }
        calculateCount()

}
        
      
});


function renderInterview(){
    filterSection.innerHTML = ''

    // for (let thrive of thrivingList) {
        console.log(interview);

     for (let interview of interviewList){
        let div = document.createElement('div');
        div.className = (' card flex justify-between border-b-white bg-white rounded-[8px] px-5 py-10')
        div.innerHTML =  `
        <div class="space-y-6">
                    <!-- part 1 -->
                    <div>
                        <p class="mobileName text-3xl font-semibold">${interview.mobileName}</p>
                        <p class="reactName">React Native Developer</p>
                    </div>
                    <!-- part-2 -->
                     <div class="flex gap-2">
                        <p class="jobcatagory">Remote</p>
                        <p class="jobTime">Full-time</p>
                        <p class="jobSalary">$130,000 - $175,000</p>
                     </div>
                     <!-- part 3 -->
                      <div>
                        <p class="status bg-gray-500 px-2 py-2 justify-items-center">${interview.status}</p>
                        <p class="notes">Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.</p>
                      </div>
                      <div class="flex gap-5">
                           <button class="interview-btn border-2 border-green-500 rounded-[8px] px-1 py-2 text-green-700">INTERVIEW</button>
                           <button class="rejected-btn border-2 border-red-500 rounded-[8px] px-1 py-2 text-red-700">REJECTED</button>
                       </div>
                </div>
                <!-- main part 2 -->
                <div>
                    <button class="btn-delete">Delete</button>
                </div>

        `
        // filterSection.appendChild(div)
        filterSection.appendChild(div)
        // console.log(interview);
     }   

}


function renderRejected(){
    filterSection.innerHTML = ''

    // for (let thrive of thrivingList) {
        console.log(rejected);

     for (let rejected of rejectedList){
        let div = document.createElement('div');
        div.className = (' card flex justify-between border-b-white bg-white rounded-[8px] px-5 py-10')
        div.innerHTML =  `
        <div class="space-y-6">
                    <!-- part 1 -->
                    <div>
                        <p class="mobileName text-3xl font-semibold">${rejected.mobileName}</p>
                        <p class="reactName">React Native Developer</p>
                    </div>
                    <!-- part-2 -->
                     <div class="flex gap-2">
                        <p class="jobcatagory">Remote</p>
                        <p class="jobTime">Full-time</p>
                        <p class="jobSalary">$130,000 - $175,000</p>
                     </div>
                     <!-- part 3 -->
                      <div>
                        <p class="status bg-gray-500 px-2 py-2 justify-items-center">${rejected.status}</p>
                        <p class="notes">Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.</p>
                      </div>
                      <div class="flex gap-5">
                           <button class="interview-btn border-2 border-green-500 rounded-[8px] px-1 py-2 text-green-700">INTERVIEW</button>
                           <button class="rejected-btn border-2 border-red-500 rounded-[8px] px-1 py-2 text-red-700">REJECTED</button>
                       </div>
                </div>
                <!-- main part 2 -->
                <div>
                    <button class="btn-delete">Delete</button>
                </div>

        `
        // filterSection.appendChild(div)
        filterSection.appendChild(div)
        // console.log(interview);
     }   

}