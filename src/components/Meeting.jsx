const Meeting = () =>{
    return (
        <div className="flex flex-wrap h-[250px] w-[350px] gap-3 px-5 py-5 bg-white rounded-lg mt-8">
            <div className="flex flex-col items-center gap-1">
                <img className="h-[50px] w-[50px]" src="https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/file-uploads/themes/2157071347/settings_images/b3b70e-3b65-73d-3fc3-d2db0bd32b5_assets-HV-07.png"></img>
                <p className="font-semibold"> Schedule a Webinar </p>
            </div>

            <div className="flex flex-col items-center gap-1">
                <img className="h-[50px] w-[50px]" src ="https://uxwing.com/wp-content/themes/uxwing/download/user-interface/addition-color-icon.png"></img>
                <p className="font-semibold" >Join a webinar</p>
            </div>

            <div className="flex flex-col items-center gap-2">
                <img className="h-[50px] w-[50px]" src= "https://www.droidviews.com/wp-content/uploads/2019/02/reduce-video-file-Size.jpg"></img>
                <p className="font-semibold">Open recording</p>
            </div>
        </div>
    )
}

export default Meeting;