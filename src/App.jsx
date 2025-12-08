import React from 'react'
import "./index.css";
import Card from './components/card'
import { Bookmark } from 'lucide-react';
 const App=()=>{

  const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 55,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png",
    companyName: "Amazon",
    datePosted: "10 weeks ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 70,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://cdn-icons-png.flaticon.com/512/0/747.png",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 60,
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
    companyName: "Netflix",
    datePosted: "3 days ago",
    post: "Data Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 75,
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://static.dezeen.com/uploads/2021/11/meta-facebook-rebranding-name-news_dezeen_2364_col_hero2.jpg",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 58,
    location: "Delhi, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Microsoft_logo_%282012%29.svg/2560px-Microsoft_logo_%282012%29.svg.png",
    companyName: "Microsoft",
    datePosted: "6 days ago",
    post: "Cloud Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: 65,
    location: "Pune, India"
  },
  {
    brandLogo: "https://download.logo.wine/logo/Nvidia/Nvidia-Logo.wine.png",
    companyName: "NVIDIA",
    datePosted: "4 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 85,
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Tesla_Motors.svg/372px-Tesla_Motors.svg.png",
    companyName: "Tesla",
    datePosted: "8 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 52,
    location: "Austin, USA"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2021/04/Adobe-logo.png",
    companyName: "Adobe",
    datePosted: "12 days ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: 45,
    location: "Noida, India"
  },
  {
    brandLogo: "https://e7.pngegg.com/pngimages/745/278/png-clipart-logo-oracle-corporation-oracle-crm-bluekai-brand-erp-icon-company-text.png",
    companyName: "Oracle",
    datePosted: "9 weeks ago",
    post: "Database Administrator",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 72,
    location: "Chennai, India"
  }
];


  return(

<div className="parent" >
  {
    jobOpenings.map(function(elem)
    {
    return <Card company={elem.companyName} 
    dateofpost={elem.datePosted} 
    posts={elem.post}
    imglogo={elem.brandLogo} 
    level={elem.tag1} 
    post={elem.tag2} 
    payment={elem.pay}
     loc={elem.location}
    />
    })
  }
</div>

  )
}
export default App