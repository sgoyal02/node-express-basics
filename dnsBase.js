const dns= require('dns/promises');

const dnsOps=async()=>{
    const domain='google.com';
    const testIp='4.4.4.4'; //setServer('1.1.1.1','8.8.8.8') public
    try{
        const ip4= await dns.resolve4(domain);
        console.log("looking ipv4Addr: ", ip4);
        const hostName= await dns.reverse(testIp);
        console.log("reverse lookup: ", hostName);

    }catch(err){
        console.log("dns err: ", err);
    }

}

dnsOps();