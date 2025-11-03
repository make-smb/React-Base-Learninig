import Button from "./Button/Button"

export default function TabsSection({active, onChange}){
    return(
        <section style={{marginBottom: '1rem'}}>
            <Button isActive={active==='main'} onClick={()=>onChange('main')}>Main Page</Button>
            <Button isActive={active==='feedback'} onClick={()=>onChange('feedback')}>Contact Us</Button>
            <Button isActive={active==='effect'} onClick={()=>onChange('effect')}>Effect</Button>
        </section>
    )
}