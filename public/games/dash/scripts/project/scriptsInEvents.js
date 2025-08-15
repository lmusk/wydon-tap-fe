

const scriptsInEvents = {

	async Emenu_Event21_Act1(runtime, localVars)
	{
		try{
			window.parent.postMessage({type:"back"}, '*');
		}catch(err){
			console.log(err);
		}
	},

	async Eglobal_Event2_Act1(runtime, localVars)
	{
		window.addEventListener("message", (event) => {
			const {type}=event.data;
			if(type=="level"){
				window.c3_callFunction("on.level",[event.data.dashLevel])
			}else if(type=="reward"){
				window.c3_callFunction("set.reward",[event.data.reward])
			}else if(type==="continue_game"){
				runtime.globalVars.loading = 0
			}else if(type==="get_reward"){
				window.c3_callFunction("set.reward",[50000])
			}else if(type==="get_info"){
				window.c3_callFunction("on.level",[499])
			}else if(type==="save_level"){
			
			}else if(type ==='full_screen'){
				console.log("screen mode =>",event.data.screen_mode);
				if(event.data.screen_mode === true){
					runtime.globalVars.full_screen_y = 100;
				}else{
					runtime.globalVars.full_screen_y = 0;
				}
			}
		})
	},

	async Eglobal_Event21_Act1(runtime, localVars)
	{
		try{
			window.parent.postMessage({type:"get_info"}, '*');
		}catch(err){
			console.log(err)
		}
	},

	async Eglobal_Event23_Act2(runtime, localVars)
	{
		try{
			window.parent.postMessage({type:"save_level",currentLevel: runtime.globalVars.cur_level }, '*');
		}catch(err){
			console.log(err)
		}
		
	},

	async Eglobal_Event24_Act1(runtime, localVars)
	{
		try{
			window.parent.postMessage({type:"get_reward",level:runtime.globalVars.cur_level}, '*');
		}catch(err){
			console.log(err);
		}
	}
};

self.C3.ScriptsInEvents = scriptsInEvents;
