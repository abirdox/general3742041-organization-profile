'use client'
import { useSelector } from "react-redux";
import DefaultTemplateView from "./default-template-view/default.template.view";
import { RootState } from "@/utils/store";
// import withAuth from "@/feature/auth/hoc/with.auth.hoc";

function AppView() {

    const { theme, colorScheme, template } = useSelector((state: RootState) => state.app)

    if (template === 'default') return (<DefaultTemplateView />)
    else return (<DefaultTemplateView />)

}

// export default withAuth(AppView);
export default AppView;