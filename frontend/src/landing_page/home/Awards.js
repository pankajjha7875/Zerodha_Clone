import React from 'react';

function Awards() {
    return (  
<div className='container mt-5'>
    <div className='row align-items-center'>
        <div className='col-md-5 p-5'>
            <img 
                src='media/images/largestBroker (1).svg' 
                alt="Largest Broker"
                style={{
                    maxWidth: '100%',
                    height: 'auto',
                    display: 'block'
                }}
            />
        </div>
        
        <div className='col-md-7 p-5 mt-5'>
            <h1>Largest stock broker in india</h1>
            <p className='mb-5'>2+ million Zerodha clients contribute to over 15% of all retail order volumes in india by trading and investing in:</p>
            
            <div className='row'>
                <div className='col-md-6'>
                    <ul style={{ paddingLeft: '20px' }}>
                        <li><p>Futures and Options</p></li>
                        <li><p>Commodity derivatives</p></li>
                        <li><p>Currency derivatives</p></li>
                    </ul>
                </div>
                
                <div className='col-md-6'>
                    <ul style={{ paddingLeft: '20px' }}>
                        <li><p>Stock & IPOs</p></li>
                        <li><p>Direct mutual funds</p></li>
                        <li><p>Bonds and Fixed Deposits</p></li>
                    </ul>
                </div>
            </div>
            <img src='media/images/pressLogos.png' alt='Press Logos' style={{width:"90%"}} />
        </div>
    </div>
</div>
    );
}

export default Awards;