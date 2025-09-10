const cl = console.log

const snackBar = (msg, icon) =>{
    Swal.fire({
        title :msg,
        icon:icon,
        timer:2500
    })
}

const hrCall = () =>{
    return new Promise((resolve, reject) =>{
    setTimeout(() =>{
        let err = Math.random() >= .5 ? false : true 
        if(!err){
            resolve(`candidate is shortlisted for FirstTechInter!!!`)
        }else{
            reject('profile does not match')
        }
    }, 1200)
})
}

const FirstTechInter = () =>{
    return new Promise ((resolve, reject)=>{
    setTimeout(() =>{
        let err = Math.random() >= .5 ? false : true 
        if(!err){
            resolve('candidate is shortlisted for SecondTechInter!!!')
        }else{
            reject(`candidate is not good in basics`, 'error')
        }
        
    }, 1000)
})
}

const SecondTechInter = () =>{
    return new Promise((resolve, reject) => {
        setTimeout(() =>{
        let err = Math.random() >= .5 ? false : true 
        if(!err){
            resolve(`candidate is shortlisted for ThirdTechInter!!!`)
        }else{
            reject(`candidate is struglling to write the code`)
        }
        }, 900)
    })
}

const mlRound = () =>{
    return new Promise((resolve, reject) =>{
    setTimeout (()=>{
        let err = Math.random() >= .5 ? false : true 
        if(!err){
            resolve(`candidate is selected for given profile`)
        }else{
            reject(`candidate is not able to explain his.her prev projects`)
        }
    },700)
})
}

const init = async () => {
    try{
        let res = await hrCall()
        cl(res)

        res = await FirstTechInter()
        cl(res)

        res = await SecondTechInter()
        cl(res)
        //snackBar(res,'success')

        res = await mlRound()
        cl(res)
    }catch(err){
            snackBar(err, 'error')
    }
    
}

init()