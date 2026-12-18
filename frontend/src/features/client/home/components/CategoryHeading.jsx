import React from 'react'
import "../style/categoryHeading.scss"

export const categories = [
    { key: "FRESH_DAIRY", title: "Fresh Dairy", subtitle: "paneer, fresh cheese & curd", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_axfghtaxfghtaxfg.png?updatedAt=1795496747675" },
    // { key: "BUTTER_CHEESE", title: "Butter, Cheese & More", subtitle: "butter, cheese, ghee", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_93yw0x93yw0x93yw%20(1).png?updatedAt=1795496818402" },
    // { key: "FRUITS_VEGETABLES", title: "Fruits & Vegetables", subtitle: "fresh fruits, veggies & herbs", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_h6qc6oh6qc6oh6qc.png?updatedAt=1795496862706" },
    // { key: "CANNED_IMPORTED", title: "Canned & Imported Items", subtitle: "tins, pasta, imported goods", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_ykchguykchguykch.png?updatedAt=1795496893953" },
    // { key: "SAUCES_SEASONING", title: "Sauces & Seasoning", subtitle: "ketchup, mayo, herbs", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_3gebdr3gebdr3geb.png?updatedAt=1795496937106" },
    // { key: "MASALA_SALT_SUGAR", title: "Masala, Salt & Sugar", subtitle: "spices, salt, sugar", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_3qm0fq3qm0fq3qm0.png?updatedAt=1795496993167" },
    // { key: "PACKAGING_MATERIAL", title: "Packaging Material", subtitle: "containers, cups, foil", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_nas1usnas1usnas1.png?updatedAt=1795497036929" },
    // { key: "CHICKEN_EGGS", title: "Chicken & Eggs", subtitle: "fresh chicken & eggs", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_9kixm39kixm39kix.png?updatedAt=1795497089230" },
    // { key: "FROZEN_INSTANT_FOOD", title: "Frozen & Instant Food", subtitle: "fries, nuggets, noodles", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_3v2ekd3v2ekd3v2e.png?updatedAt=1795497135583" },
    // { key: "BAKERY_CHOCOLATES", title: "Bakery & Chocolates", subtitle: "bread, pav, baking needs", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_w83d2tw83d2tw83d.png?updatedAt=1795497225819" },
    // { key: "EDIBLE_OILS", title: "Edible Oils", subtitle: "sunflower, mustard, olive", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_yhl5znyhl5znyhl5.png?updatedAt=1795497288903" },
    // { key: "BEVERAGES_MIXERS", title: "Beverages & Mixers", subtitle: "juices, soda, tea, coffee", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_xg1ckexg1ckexg1c.png?updatedAt=1795497426654" },
    // { key: "CLEANING_CONSUMABLES", title: "Cleaning & Consumables", subtitle: "cleaners, tissues, soaps", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_w01gssw01gssw01g.png?updatedAt=1795497371406" },
    // { key: "PULSES", title: "Pulses", subtitle: "dal, rajma, chana", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_v5z9a7v5z9a7v5z9.png?updatedAt=1795497479639" },
    // { key: "FLOURS", title: "Flours", subtitle: "atta, maida, besan", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_26h6pl26h6pl26h6.png?updatedAt=1795497528692" },
    // { key: "DRY_FRUITS_NUTS", title: "Dry Fruits & Nuts", subtitle: "almonds, cashew, raisins", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_t6at2at6at2at6at.png?updatedAt=1795497574181" },
    // { key: "RICE_PRODUCTS", title: "Rice & Rice Products", subtitle: "basmati, poha, idli rice", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_atomqeatomqeatom.png?updatedAt=1795497617585" },
    // { key: "FISH_SEAFOOD", title: "Fish, Prawns & Seafood", subtitle: "frozen fish & prawns", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_s0r1fds0r1fds0r1.png?updatedAt=1795497677440" },
    // { key: "MUTTON_DUCK", title: "Mutton, Duck & Lamb", subtitle: "mutton, duck, keema", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_5xj8ji5xj8ji5xj8.png?updatedAt=1795497703185" },
    // { key: "MENU_ADDONS", title: "Your Menu Add-ons", subtitle: "custom food solutions", image: "https://ik.imagekit.io/nikhil29/supplyX/Gemini_Generated_Image_y5p5zyy5p5zyy5p5.png?updatedAt=1795496342913" },
]

const CategoryHeading = () => {
    return (

        <>
            {categories.map((cat) => (<div key={cat.key} className='heading'>
                <div className='heading-left'>
                    <div className='heading-img'>
                        <img src={cat.image} alt={cat.title} />
                    </div>

                    <div>
                        <h1>{cat.title}</h1>
                        <p>{cat.subtitle}</p>
                    </div>
                </div>

                <div className='heading-right'>
                    <button className='arrow'>&#8249;</button>
                    <button className='arrow'>&#8250;</button>
                    <button className='seeall'>See all →</button>
                </div>
            </div>))}
        </>
    )
}

export default CategoryHeading
