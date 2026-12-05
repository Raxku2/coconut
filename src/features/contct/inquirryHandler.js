

const BACKEND_BASE = import.meta.env.VITE_BACKEND_BASE_URL

export const inquirySubmitHandller = async (payload) => {
    if (!payload) return;
    
    const res = await fetch(BACKEND_BASE + "/kanigroup/inquiry", {
        method: 'POST', headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    })

    if (res.status == 201) { return true }
    else {
        throw new Error("Not fulfilllment")
    }


}