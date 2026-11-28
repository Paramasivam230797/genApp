'use client'




import React, { useState,useContext,useEffect, useRef } from 'react'
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { Modal } from "@/components/Modal";
import { Text } from "@/components/Text";
import { TextInput } from '@/components/TextInput';
import { uf_getPFDetailsDto,uf_initiatePfDto,te_eventEmitterDto,uf_ifoDto,te_updateDto, te_refreshDto } from '@/app/interfaces/interfaces';
import i18n from '@/app/components/i18n';
import decodeToken from '@/app/components/decodeToken';
import {commonSepareteDataFromTheObject, eventFunction } from '@/app/utils/eventFunction';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import { codeExecution } from '@/app/utils/codeExecution';
import { AxiosService } from '@/app/components/axiosService';
import { useGlobal } from '@/context/GlobalContext'
import { useRouter } from 'next/navigation';
import UOmapperData from '@/context/dfdmapperContolnames.json'
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { eventBus } from '@/app/eventBus';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import { nullFilter } from '@/app/utils/nullDataFilter';
import { DecodedToken,PrimaryTableData,SecurityData,EncryptionFlagPageData,PaginationData,AllowedGroupNode,ActionDetails } from "@/types/global";
import * as v from 'valibot';
///////////////
////////////

const TextInputagent_pin_textinput = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}:any) => {  
  const { token } = useGlobal();
  const {globalState , setGlobalState} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const allState:any = useContext(TotalContext) as TotalContextProps
  const actionDetails : any = {
  "action": {
    "lock": {
      "lockMode": "",
      "name": "",
      "ttl": ""
    },
    "stateTransition": {
      "sourceQueue": "",
      "sourceStatus": "",
      "targetQueue": "",
      "targetStatus": ""
    },
    "pagination": {
      "page": "1",
      "count": "10"
    },
    "encryption": {
      "isEnabled": false,
      "selectedDpd": "",
      "encryptionMethod": ""
    },
    "events": {}
  },
  "code": "",
  "rule": {},
  "events": {},
  "mapper": [],
  "dfdKey": "undefined:"
}
  const decodedTokenObj:any = decodeToken(token);
  const [isRequredData,setIsRequredData]=useState<boolean>(false)
  const toast : Function = useInfoMsg()
  const keyset : Function = i18n.keyset("language");
  const [allCode,setAllCode]=useState<string>("");
  let schemaArray :string[] =[];
  const [dynamicStateandType,setDynamicStateandType]=useState<Record<string, any>>({name:'agent_pin_textinput',type:"text"})
  const routes: AppRouterInstance = useRouter()
  const [showProfileAsModalOpen, setShowProfileAsModalOpen] = React.useState<boolean>(false);
  const [showElementAsPopupOpen, setShowElementAsPopupOpen] = React.useState<boolean>(false);
  const encryptionFlagCont: boolean = encryptionFlagCompData?.flag || false;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData?.dpd;
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData?.method;
   //another screen
  const {over_all_agent_groupd5815, setover_all_agent_groupd5815}= useContext(TotalContext) as TotalContextProps;
  const {over_all_agent_groupd5815Props, setover_all_agent_groupd5815Props}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_tab_groupdbeeb, setcash_in_tab_groupdbeeb}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_tab_groupdbeebProps, setcash_in_tab_groupdbeebProps}= useContext(TotalContext) as TotalContextProps;
  const {home_tab_header30b33, sethome_tab_header30b33}= useContext(TotalContext) as TotalContextProps;
  const {home_tab_header30b33Props, sethome_tab_header30b33Props}= useContext(TotalContext) as TotalContextProps;
  const {agent_home_header_group4253e, setagent_home_header_group4253e}= useContext(TotalContext) as TotalContextProps;
  const {agent_home_header_group4253eProps, setagent_home_header_group4253eProps}= useContext(TotalContext) as TotalContextProps;
  const {agent_home_group9fa21, setagent_home_group9fa21}= useContext(TotalContext) as TotalContextProps;
  const {agent_home_group9fa21Props, setagent_home_group9fa21Props}= useContext(TotalContext) as TotalContextProps;
  const {group333bb, setgroup333bb}= useContext(TotalContext) as TotalContextProps;
  const {group333bbProps, setgroup333bbProps}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_group0c9f4, setcash_in_group0c9f4}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_group0c9f4Props, setcash_in_group0c9f4Props}= useContext(TotalContext) as TotalContextProps;
  const {cash_out_group794cd, setcash_out_group794cd}= useContext(TotalContext) as TotalContextProps;
  const {cash_out_group794cdProps, setcash_out_group794cdProps}= useContext(TotalContext) as TotalContextProps;
  const {all_transaction_groupf1126, setall_transaction_groupf1126}= useContext(TotalContext) as TotalContextProps;
  const {all_transaction_groupf1126Props, setall_transaction_groupf1126Props}= useContext(TotalContext) as TotalContextProps;
  const {authorizations_groupebbd9, setauthorizations_groupebbd9}= useContext(TotalContext) as TotalContextProps;
  const {authorizations_groupebbd9Props, setauthorizations_groupebbd9Props}= useContext(TotalContext) as TotalContextProps;
  const {combo_groupfbe49, setcombo_groupfbe49}= useContext(TotalContext) as TotalContextProps;
  const {combo_groupfbe49Props, setcombo_groupfbe49Props}= useContext(TotalContext) as TotalContextProps;
  const {card_groupd8ab5, setcard_groupd8ab5}= useContext(TotalContext) as TotalContextProps;
  const {card_groupd8ab5Props, setcard_groupd8ab5Props}= useContext(TotalContext) as TotalContextProps;
  const {total_group865ac, settotal_group865ac}= useContext(TotalContext) as TotalContextProps;
  const {total_group865acProps, settotal_group865acProps}= useContext(TotalContext) as TotalContextProps;
  const {successful_group6db4a, setsuccessful_group6db4a}= useContext(TotalContext) as TotalContextProps;
  const {successful_group6db4aProps, setsuccessful_group6db4aProps}= useContext(TotalContext) as TotalContextProps;
  const {failed_groupad486, setfailed_groupad486}= useContext(TotalContext) as TotalContextProps;
  const {failed_groupad486Props, setfailed_groupad486Props}= useContext(TotalContext) as TotalContextProps;
  const {pending_group712e3, setpending_group712e3}= useContext(TotalContext) as TotalContextProps;
  const {pending_group712e3Props, setpending_group712e3Props}= useContext(TotalContext) as TotalContextProps;
  const {returned_groupdcfcf, setreturned_groupdcfcf}= useContext(TotalContext) as TotalContextProps;
  const {returned_groupdcfcfProps, setreturned_groupdcfcfProps}= useContext(TotalContext) as TotalContextProps;
  const {bar_chart_group43f10, setbar_chart_group43f10}= useContext(TotalContext) as TotalContextProps;
  const {bar_chart_group43f10Props, setbar_chart_group43f10Props}= useContext(TotalContext) as TotalContextProps;
  const {piea_chart_groupb5c9e, setpiea_chart_groupb5c9e}= useContext(TotalContext) as TotalContextProps;
  const {piea_chart_groupb5c9eProps, setpiea_chart_groupb5c9eProps}= useContext(TotalContext) as TotalContextProps;
  const {recent_transactions_groupf5c36, setrecent_transactions_groupf5c36}= useContext(TotalContext) as TotalContextProps;
  const {recent_transactions_groupf5c36Props, setrecent_transactions_groupf5c36Props}= useContext(TotalContext) as TotalContextProps;
  const {recent_tran_value_group8d7fb, setrecent_tran_value_group8d7fb}= useContext(TotalContext) as TotalContextProps;
  const {recent_tran_value_group8d7fbProps, setrecent_tran_value_group8d7fbProps}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_tab08d92, setcash_in_tab08d92}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_tab08d92Props, setcash_in_tab08d92Props}= useContext(TotalContext) as TotalContextProps;
  const {agent_cash_in_header_group0047a, setagent_cash_in_header_group0047a}= useContext(TotalContext) as TotalContextProps;
  const {agent_cash_in_header_group0047aProps, setagent_cash_in_header_group0047aProps}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_sub_group517b6, setcash_in_sub_group517b6}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_sub_group517b6Props, setcash_in_sub_group517b6Props}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_details_tab_group830e2, setcash_in_details_tab_group830e2}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_details_tab_group830e2Props, setcash_in_details_tab_group830e2Props}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_details_tab_header8ba3d, setcash_in_details_tab_header8ba3d}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_details_tab_header8ba3dProps, setcash_in_details_tab_header8ba3dProps}= useContext(TotalContext) as TotalContextProps;
  const {details_group2ccae, setdetails_group2ccae}= useContext(TotalContext) as TotalContextProps;
  const {details_group2ccaeProps, setdetails_group2ccaeProps}= useContext(TotalContext) as TotalContextProps;
  const {details_sub_group1cc92, setdetails_sub_group1cc92}= useContext(TotalContext) as TotalContextProps;
  const {details_sub_group1cc92Props, setdetails_sub_group1cc92Props}= useContext(TotalContext) as TotalContextProps;
  const {banda_enterprise_group123ad, setbanda_enterprise_group123ad}= useContext(TotalContext) as TotalContextProps;
  const {banda_enterprise_group123adProps, setbanda_enterprise_group123adProps}= useContext(TotalContext) as TotalContextProps;
  const {review_tab_header7f92e, setreview_tab_header7f92e}= useContext(TotalContext) as TotalContextProps;
  const {review_tab_header7f92eProps, setreview_tab_header7f92eProps}= useContext(TotalContext) as TotalContextProps;
  const {review_groupe9047, setreview_groupe9047}= useContext(TotalContext) as TotalContextProps;
  const {review_groupe9047Props, setreview_groupe9047Props}= useContext(TotalContext) as TotalContextProps;
  const {pin_header2dfab, setpin_header2dfab}= useContext(TotalContext) as TotalContextProps;
  const {pin_header2dfabProps, setpin_header2dfabProps}= useContext(TotalContext) as TotalContextProps;
  const {pin_group6b7b3, setpin_group6b7b3}= useContext(TotalContext) as TotalContextProps;
  const {pin_group6b7b3Props, setpin_group6b7b3Props}= useContext(TotalContext) as TotalContextProps;
  const {pin_value_groupa4179, setpin_value_groupa4179}= useContext(TotalContext) as TotalContextProps;
  const {pin_value_groupa4179Props, setpin_value_groupa4179Props}= useContext(TotalContext) as TotalContextProps;
  const {pn_to_submit_header_text0ab43, setpn_to_submit_header_text0ab43}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_zmw_text00f88, setcash_in_zmw_text00f88}= useContext(TotalContext) as TotalContextProps;
  const {cash_in_value_bind_text045c1, setcash_in_value_bind_text045c1}= useContext(TotalContext) as TotalContextProps;
  const {agent_pin_textinputeeb3f, setagent_pin_textinputeeb3f}= useContext(TotalContext) as TotalContextProps;
  const {back_button1d407, setback_button1d407}= useContext(TotalContext) as TotalContextProps;
  const {confrim_payment_button731d2, setconfrim_payment_button731d2}= useContext(TotalContext) as TotalContextProps;
  const {processing_tab_header65005, setprocessing_tab_header65005}= useContext(TotalContext) as TotalContextProps;
  const {processing_tab_header65005Props, setprocessing_tab_header65005Props}= useContext(TotalContext) as TotalContextProps;
  const {processing_groupcf32d, setprocessing_groupcf32d}= useContext(TotalContext) as TotalContextProps;
  const {processing_groupcf32dProps, setprocessing_groupcf32dProps}= useContext(TotalContext) as TotalContextProps;
  const {transactions5c112, settransactions5c112}= useContext(TotalContext) as TotalContextProps;
  const {transactions5c112Props, settransactions5c112Props}= useContext(TotalContext) as TotalContextProps;
  const {view_all_group49440, setview_all_group49440}= useContext(TotalContext) as TotalContextProps;
  const {view_all_group49440Props, setview_all_group49440Props}= useContext(TotalContext) as TotalContextProps;
  const {transction_lookup_tab_group50ba7, settransction_lookup_tab_group50ba7}= useContext(TotalContext) as TotalContextProps;
  const {transction_lookup_tab_group50ba7Props, settransction_lookup_tab_group50ba7Props}= useContext(TotalContext) as TotalContextProps;
  const {view_all88007, setview_all88007}= useContext(TotalContext) as TotalContextProps;
  const {view_all88007Props, setview_all88007Props}= useContext(TotalContext) as TotalContextProps;
  const {list_group0a42e, setlist_group0a42e}= useContext(TotalContext) as TotalContextProps;
  const {list_group0a42eProps, setlist_group0a42eProps}= useContext(TotalContext) as TotalContextProps;
  const {success_tab322ca, setsuccess_tab322ca}= useContext(TotalContext) as TotalContextProps;
  const {success_tab322caProps, setsuccess_tab322caProps}= useContext(TotalContext) as TotalContextProps;
  const {success_list_groupc4f8b, setsuccess_list_groupc4f8b}= useContext(TotalContext) as TotalContextProps;
  const {success_list_groupc4f8bProps, setsuccess_list_groupc4f8bProps}= useContext(TotalContext) as TotalContextProps;
  const {failure_tab7cf93, setfailure_tab7cf93}= useContext(TotalContext) as TotalContextProps;
  const {failure_tab7cf93Props, setfailure_tab7cf93Props}= useContext(TotalContext) as TotalContextProps;
  const {failure_list_group9531a, setfailure_list_group9531a}= useContext(TotalContext) as TotalContextProps;
  const {failure_list_group9531aProps, setfailure_list_group9531aProps}= useContext(TotalContext) as TotalContextProps;
  const {return_tab3302f, setreturn_tab3302f}= useContext(TotalContext) as TotalContextProps;
  const {return_tab3302fProps, setreturn_tab3302fProps}= useContext(TotalContext) as TotalContextProps;
  const {return_list_group8f2a3, setreturn_list_group8f2a3}= useContext(TotalContext) as TotalContextProps;
  const {return_list_group8f2a3Props, setreturn_list_group8f2a3Props}= useContext(TotalContext) as TotalContextProps;
  

  // Validation  
    const [error, setError] = useState<string>('');
  schemaArray = [] ;
    function SourceIdFilter(eventProperty:any,matchingSequence?:string){
    let ans : any[] = [];
    let id : string = "";
    if(eventProperty.name=='saveHandler' && eventProperty.sequence == matchingSequence)
    {
      return [eventProperty.id]
    }
    if(eventProperty.name=='eventEmitter' && eventProperty.sequence == matchingSequence)
    {
      return [eventProperty.id]
    }
    for(let i=0;i<eventProperty?.children?.length;i++)
    {
      let temp:any=SourceIdFilter(eventProperty?.children[i],matchingSequence)
      if(temp.length)
      {
        ans.push(eventProperty?.children[i].id)
        id=id+"|"+eventProperty?.children[i].id
        ans.push(...temp)
      }
    }
    return ans
  }
  const handleChange = async(e: any) => {
      let validate:any;    
      setError('');
      setValidate((pre:any)=>({...pre,agentPortal_v1:{...pre?.agentPortal_v1,agent_pin_textinput:undefined}}));
    if(dynamicStateandType.type=="number"){
    setpin_value_groupa4179((prev: any) => ({ ...prev, agent_pin_textinput: +e.target.value }));
    }
    else{
    setpin_value_groupa4179((prev: any) => ({ ...prev, agent_pin_textinput: e.target.value }));
    }
    const newInputValue = dynamicStateandType.type=="number" ? +e.target.value : e.target.value;
    let code:string=allCode;
     if (code != '') {
      let codeStates: any = {};
        codeStates['over_all_agent_group'] = over_all_agent_groupd5815,
        codeStates['setover_all_agent_group'] = setover_all_agent_groupd5815,
        codeStates['over_all_agent_groupd5815'] = over_all_agent_groupd5815Props,
        codeStates['setover_all_agent_groupd5815'] = setover_all_agent_groupd5815Props,
        codeStates['cash_in_tab_group'] = cash_in_tab_groupdbeeb,
        codeStates['setcash_in_tab_group'] = setcash_in_tab_groupdbeeb,
        codeStates['cash_in_tab_groupdbeeb'] = cash_in_tab_groupdbeebProps,
        codeStates['setcash_in_tab_groupdbeeb'] = setcash_in_tab_groupdbeebProps,
        codeStates['home_tab_header'] = home_tab_header30b33,
        codeStates['sethome_tab_header'] = sethome_tab_header30b33,
        codeStates['home_tab_header30b33'] = home_tab_header30b33Props,
        codeStates['sethome_tab_header30b33'] = sethome_tab_header30b33Props,
        codeStates['agent_home_header_group'] = agent_home_header_group4253e,
        codeStates['setagent_home_header_group'] = setagent_home_header_group4253e,
        codeStates['agent_home_header_group4253e'] = agent_home_header_group4253eProps,
        codeStates['setagent_home_header_group4253e'] = setagent_home_header_group4253eProps,
        codeStates['agent_home_group'] = agent_home_group9fa21,
        codeStates['setagent_home_group'] = setagent_home_group9fa21,
        codeStates['agent_home_group9fa21'] = agent_home_group9fa21Props,
        codeStates['setagent_home_group9fa21'] = setagent_home_group9fa21Props,
        codeStates['group'] = group333bb,
        codeStates['setgroup'] = setgroup333bb,
        codeStates['group333bb'] = group333bbProps,
        codeStates['setgroup333bb'] = setgroup333bbProps,
        codeStates['cash_in_group'] = cash_in_group0c9f4,
        codeStates['setcash_in_group'] = setcash_in_group0c9f4,
        codeStates['cash_in_group0c9f4'] = cash_in_group0c9f4Props,
        codeStates['setcash_in_group0c9f4'] = setcash_in_group0c9f4Props,
        codeStates['cash_out_group'] = cash_out_group794cd,
        codeStates['setcash_out_group'] = setcash_out_group794cd,
        codeStates['cash_out_group794cd'] = cash_out_group794cdProps,
        codeStates['setcash_out_group794cd'] = setcash_out_group794cdProps,
        codeStates['all_transaction_group'] = all_transaction_groupf1126,
        codeStates['setall_transaction_group'] = setall_transaction_groupf1126,
        codeStates['all_transaction_groupf1126'] = all_transaction_groupf1126Props,
        codeStates['setall_transaction_groupf1126'] = setall_transaction_groupf1126Props,
        codeStates['authorizations_group'] = authorizations_groupebbd9,
        codeStates['setauthorizations_group'] = setauthorizations_groupebbd9,
        codeStates['authorizations_groupebbd9'] = authorizations_groupebbd9Props,
        codeStates['setauthorizations_groupebbd9'] = setauthorizations_groupebbd9Props,
        codeStates['combo_group'] = combo_groupfbe49,
        codeStates['setcombo_group'] = setcombo_groupfbe49,
        codeStates['combo_groupfbe49'] = combo_groupfbe49Props,
        codeStates['setcombo_groupfbe49'] = setcombo_groupfbe49Props,
        codeStates['card_group'] = card_groupd8ab5,
        codeStates['setcard_group'] = setcard_groupd8ab5,
        codeStates['card_groupd8ab5'] = card_groupd8ab5Props,
        codeStates['setcard_groupd8ab5'] = setcard_groupd8ab5Props,
        codeStates['total_group'] = total_group865ac,
        codeStates['settotal_group'] = settotal_group865ac,
        codeStates['total_group865ac'] = total_group865acProps,
        codeStates['settotal_group865ac'] = settotal_group865acProps,
        codeStates['successful_group'] = successful_group6db4a,
        codeStates['setsuccessful_group'] = setsuccessful_group6db4a,
        codeStates['successful_group6db4a'] = successful_group6db4aProps,
        codeStates['setsuccessful_group6db4a'] = setsuccessful_group6db4aProps,
        codeStates['failed_group'] = failed_groupad486,
        codeStates['setfailed_group'] = setfailed_groupad486,
        codeStates['failed_groupad486'] = failed_groupad486Props,
        codeStates['setfailed_groupad486'] = setfailed_groupad486Props,
        codeStates['pending_group'] = pending_group712e3,
        codeStates['setpending_group'] = setpending_group712e3,
        codeStates['pending_group712e3'] = pending_group712e3Props,
        codeStates['setpending_group712e3'] = setpending_group712e3Props,
        codeStates['returned_group'] = returned_groupdcfcf,
        codeStates['setreturned_group'] = setreturned_groupdcfcf,
        codeStates['returned_groupdcfcf'] = returned_groupdcfcfProps,
        codeStates['setreturned_groupdcfcf'] = setreturned_groupdcfcfProps,
        codeStates['bar_chart_group'] = bar_chart_group43f10,
        codeStates['setbar_chart_group'] = setbar_chart_group43f10,
        codeStates['bar_chart_group43f10'] = bar_chart_group43f10Props,
        codeStates['setbar_chart_group43f10'] = setbar_chart_group43f10Props,
        codeStates['piea_chart_group'] = piea_chart_groupb5c9e,
        codeStates['setpiea_chart_group'] = setpiea_chart_groupb5c9e,
        codeStates['piea_chart_groupb5c9e'] = piea_chart_groupb5c9eProps,
        codeStates['setpiea_chart_groupb5c9e'] = setpiea_chart_groupb5c9eProps,
        codeStates['recent_transactions_group'] = recent_transactions_groupf5c36,
        codeStates['setrecent_transactions_group'] = setrecent_transactions_groupf5c36,
        codeStates['recent_transactions_groupf5c36'] = recent_transactions_groupf5c36Props,
        codeStates['setrecent_transactions_groupf5c36'] = setrecent_transactions_groupf5c36Props,
        codeStates['recent_tran_value_group'] = recent_tran_value_group8d7fb,
        codeStates['setrecent_tran_value_group'] = setrecent_tran_value_group8d7fb,
        codeStates['recent_tran_value_group8d7fb'] = recent_tran_value_group8d7fbProps,
        codeStates['setrecent_tran_value_group8d7fb'] = setrecent_tran_value_group8d7fbProps,
        codeStates['cash_in_tab'] = cash_in_tab08d92,
        codeStates['setcash_in_tab'] = setcash_in_tab08d92,
        codeStates['cash_in_tab08d92'] = cash_in_tab08d92Props,
        codeStates['setcash_in_tab08d92'] = setcash_in_tab08d92Props,
        codeStates['agent_cash_in_header_group'] = agent_cash_in_header_group0047a,
        codeStates['setagent_cash_in_header_group'] = setagent_cash_in_header_group0047a,
        codeStates['agent_cash_in_header_group0047a'] = agent_cash_in_header_group0047aProps,
        codeStates['setagent_cash_in_header_group0047a'] = setagent_cash_in_header_group0047aProps,
        codeStates['cash_in_sub_group'] = cash_in_sub_group517b6,
        codeStates['setcash_in_sub_group'] = setcash_in_sub_group517b6,
        codeStates['cash_in_sub_group517b6'] = cash_in_sub_group517b6Props,
        codeStates['setcash_in_sub_group517b6'] = setcash_in_sub_group517b6Props,
        codeStates['cash_in_details_tab_group'] = cash_in_details_tab_group830e2,
        codeStates['setcash_in_details_tab_group'] = setcash_in_details_tab_group830e2,
        codeStates['cash_in_details_tab_group830e2'] = cash_in_details_tab_group830e2Props,
        codeStates['setcash_in_details_tab_group830e2'] = setcash_in_details_tab_group830e2Props,
        codeStates['cash_in_details_tab_header'] = cash_in_details_tab_header8ba3d,
        codeStates['setcash_in_details_tab_header'] = setcash_in_details_tab_header8ba3d,
        codeStates['cash_in_details_tab_header8ba3d'] = cash_in_details_tab_header8ba3dProps,
        codeStates['setcash_in_details_tab_header8ba3d'] = setcash_in_details_tab_header8ba3dProps,
        codeStates['details_group'] = details_group2ccae,
        codeStates['setdetails_group'] = setdetails_group2ccae,
        codeStates['details_group2ccae'] = details_group2ccaeProps,
        codeStates['setdetails_group2ccae'] = setdetails_group2ccaeProps,
        codeStates['details_sub_group'] = details_sub_group1cc92,
        codeStates['setdetails_sub_group'] = setdetails_sub_group1cc92,
        codeStates['details_sub_group1cc92'] = details_sub_group1cc92Props,
        codeStates['setdetails_sub_group1cc92'] = setdetails_sub_group1cc92Props,
        codeStates['banda_enterprise_group'] = banda_enterprise_group123ad,
        codeStates['setbanda_enterprise_group'] = setbanda_enterprise_group123ad,
        codeStates['banda_enterprise_group123ad'] = banda_enterprise_group123adProps,
        codeStates['setbanda_enterprise_group123ad'] = setbanda_enterprise_group123adProps,
        codeStates['review_tab_header'] = review_tab_header7f92e,
        codeStates['setreview_tab_header'] = setreview_tab_header7f92e,
        codeStates['review_tab_header7f92e'] = review_tab_header7f92eProps,
        codeStates['setreview_tab_header7f92e'] = setreview_tab_header7f92eProps,
        codeStates['review_group'] = review_groupe9047,
        codeStates['setreview_group'] = setreview_groupe9047,
        codeStates['review_groupe9047'] = review_groupe9047Props,
        codeStates['setreview_groupe9047'] = setreview_groupe9047Props,
        codeStates['pin_header'] = pin_header2dfab,
        codeStates['setpin_header'] = setpin_header2dfab,
        codeStates['pin_header2dfab'] = pin_header2dfabProps,
        codeStates['setpin_header2dfab'] = setpin_header2dfabProps,
        codeStates['pin_group'] = pin_group6b7b3,
        codeStates['setpin_group'] = setpin_group6b7b3,
        codeStates['pin_group6b7b3'] = pin_group6b7b3Props,
        codeStates['setpin_group6b7b3'] = setpin_group6b7b3Props,
        codeStates['pin_value_group'] = pin_value_groupa4179,
        codeStates['setpin_value_group'] = setpin_value_groupa4179,
        codeStates['pin_value_groupa4179'] = pin_value_groupa4179Props,
        codeStates['setpin_value_groupa4179'] = setpin_value_groupa4179Props,
        codeStates['pn_to_submit_header_text'] = pn_to_submit_header_text0ab43,
        codeStates['setpn_to_submit_header_text'] = setpn_to_submit_header_text0ab43,
        codeStates['cash_in_zmw_text'] = cash_in_zmw_text00f88,
        codeStates['setcash_in_zmw_text'] = setcash_in_zmw_text00f88,
        codeStates['cash_in_value_bind_text'] = cash_in_value_bind_text045c1,
        codeStates['setcash_in_value_bind_text'] = setcash_in_value_bind_text045c1,
        codeStates['agent_pin_textinput'] = agent_pin_textinputeeb3f,
        codeStates['setagent_pin_textinput'] = setagent_pin_textinputeeb3f,
        codeStates['back_button'] = back_button1d407,
        codeStates['setback_button'] = setback_button1d407,
        codeStates['confrim_payment_button'] = confrim_payment_button731d2,
        codeStates['setconfrim_payment_button'] = setconfrim_payment_button731d2,
        codeStates['processing_tab_header'] = processing_tab_header65005,
        codeStates['setprocessing_tab_header'] = setprocessing_tab_header65005,
        codeStates['processing_tab_header65005'] = processing_tab_header65005Props,
        codeStates['setprocessing_tab_header65005'] = setprocessing_tab_header65005Props,
        codeStates['processing_group'] = processing_groupcf32d,
        codeStates['setprocessing_group'] = setprocessing_groupcf32d,
        codeStates['processing_groupcf32d'] = processing_groupcf32dProps,
        codeStates['setprocessing_groupcf32d'] = setprocessing_groupcf32dProps,
        codeStates['transactions'] = transactions5c112,
        codeStates['settransactions'] = settransactions5c112,
        codeStates['transactions5c112'] = transactions5c112Props,
        codeStates['settransactions5c112'] = settransactions5c112Props,
        codeStates['view_all_group'] = view_all_group49440,
        codeStates['setview_all_group'] = setview_all_group49440,
        codeStates['view_all_group49440'] = view_all_group49440Props,
        codeStates['setview_all_group49440'] = setview_all_group49440Props,
        codeStates['transction_lookup_tab_group'] = transction_lookup_tab_group50ba7,
        codeStates['settransction_lookup_tab_group'] = settransction_lookup_tab_group50ba7,
        codeStates['transction_lookup_tab_group50ba7'] = transction_lookup_tab_group50ba7Props,
        codeStates['settransction_lookup_tab_group50ba7'] = settransction_lookup_tab_group50ba7Props,
        codeStates['view_all'] = view_all88007,
        codeStates['setview_all'] = setview_all88007,
        codeStates['view_all88007'] = view_all88007Props,
        codeStates['setview_all88007'] = setview_all88007Props,
        codeStates['list_group'] = list_group0a42e,
        codeStates['setlist_group'] = setlist_group0a42e,
        codeStates['list_group0a42e'] = list_group0a42eProps,
        codeStates['setlist_group0a42e'] = setlist_group0a42eProps,
        codeStates['success_tab'] = success_tab322ca,
        codeStates['setsuccess_tab'] = setsuccess_tab322ca,
        codeStates['success_tab322ca'] = success_tab322caProps,
        codeStates['setsuccess_tab322ca'] = setsuccess_tab322caProps,
        codeStates['success_list_group'] = success_list_groupc4f8b,
        codeStates['setsuccess_list_group'] = setsuccess_list_groupc4f8b,
        codeStates['success_list_groupc4f8b'] = success_list_groupc4f8bProps,
        codeStates['setsuccess_list_groupc4f8b'] = setsuccess_list_groupc4f8bProps,
        codeStates['failure_tab'] = failure_tab7cf93,
        codeStates['setfailure_tab'] = setfailure_tab7cf93,
        codeStates['failure_tab7cf93'] = failure_tab7cf93Props,
        codeStates['setfailure_tab7cf93'] = setfailure_tab7cf93Props,
        codeStates['failure_list_group'] = failure_list_group9531a,
        codeStates['setfailure_list_group'] = setfailure_list_group9531a,
        codeStates['failure_list_group9531a'] = failure_list_group9531aProps,
        codeStates['setfailure_list_group9531a'] = setfailure_list_group9531aProps,
        codeStates['return_tab'] = return_tab3302f,
        codeStates['setreturn_tab'] = setreturn_tab3302f,
        codeStates['return_tab3302f'] = return_tab3302fProps,
        codeStates['setreturn_tab3302f'] = setreturn_tab3302fProps,
        codeStates['return_list_group'] = return_list_group8f2a3,
        codeStates['setreturn_list_group'] = setreturn_list_group8f2a3,
        codeStates['return_list_group8f2a3'] = return_list_group8f2a3Props,
        codeStates['setreturn_list_group8f2a3'] = setreturn_list_group8f2a3Props,
    codeExecution(code,codeStates);
    }  
     try{
      setIsProcessing(true);
        let copyFormhandlerData :any = {}

    }catch (err: any) {
      setIsProcessing(false);
      if(typeof err == 'string')
        toast(err, 'danger');
      else
        toast(err?.response?.data?.errorDetails?.message, 'danger');
    }finally{
      setIsProcessing(false);
    }
  }

  const handleValidate=async (e?:any) => {
      let validate:any
  }
  const handleBlur=async (e?:any) => {
      let validate:any

    try{
      setIsProcessing(true);
        let copyFormhandlerData :any = {}

    }catch (err: any) {
      setIsProcessing(false);
      if(typeof err == 'string')
        toast(err, 'danger');
      else
        toast(err?.response?.data?.errorDetails?.message, 'danger');
    }finally{
      setIsProcessing(false);
    }
  }
  const handleMapperValue=async()=>{
    try{
      const orchestrationData:any = getControlOrchestrationData(
        controlData,
        "61fda3fccf4447e3b2c936327a1a4179",
        "d9ba03cc722b47cd88ed97fde3ceeb3f"
      );
      // const orchestrationData: any = await AxiosService.post(
      //   '/UF/Orchestration',
      //   {
      //     key: "CK:CT005:FNGK:AF:FNK:UF-UFW:CATK:VPP:AFGK:TPS:AFK:agentPortal:AFVK:v1",
      //     componentId: "61fda3fccf4447e3b2c936327a1a4179",
      //     controlId: "d9ba03cc722b47cd88ed97fde3ceeb3f",
      //     isTable: false,
      //     from:"TextInputagent_pin_textinput",
      //     accessProfile:accessProfile
      //   },
      //   {
      //     headers: {
      //       Authorization: `Bearer ${token}`
      //     }
      //   }
      // )
      // if(orchestrationData?.data?.error == true){
       
      //   return
      // }
      setAllCode(orchestrationData?.data?.code);
      if (orchestrationData?.data?.dataType ==='integer' || orchestrationData?.data?.dataType ==='number') {
        setDynamicStateandType({name:'agent_pin_textinput', type: 'number'});
      }
      // if(orchestrationData?.data?.schemaData?.at(0)?.nodeType=='apinode'){
      // if(orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties){
      //   let type:any={name:'agent_pin_textinput',type:'text'};
      //   type={
      //     name:'agent_pin_textinput',
      //     type: orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties.agent_pin_textinput.type == 'string' ? 'text' : orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties.agent_pin_textinput.type =='integer' ? 'number' : orchestrationData?.data?.schemaData?.at(0)?.schema.responses["200"].content["application/json"].schema.items.properties.agent_pin_textinput.type
      //   }
      //   setDynamicStateandType(type);
      // }
      // }else if(orchestrationData?.data?.schemaData?.at(0)?.nodeType=='dbnode'){
      //   if(orchestrationData?.data?.schemaData?.at(0)?.schema.properties){
      //   let type:any={name:'agent_pin_textinput',type:'text'};
      //   type={
      //     name:'agent_pin_textinput',
      //     type: orchestrationData?.data?.schemaData?.at(0)?.schema.properties.agent_pin_textinput.type == 'string' ? 'text' : orchestrationData?.data?.schemaData?.at(0)?.schema.properties.agent_pin_textinput.type =='integer' ? 'number' : orchestrationData?.data?.schemaData?.at(0)?.schema.properties.agent_pin_textinput.type
      //   }
      //   setDynamicStateandType(type);
      // }
      // }
    }
    catch(err)
    {
      console.log(err);
    }
  }
  const pin_value_groupa4179Ref = useRef<any>(pin_value_groupa4179);
  useEffect(() => { pin_value_groupa4179Ref.current = pin_value_groupa4179; }, [pin_value_groupa4179]);
  useEffect(()=>{
      handleMapperValue();
      if(validateRefetch.init!=0)
        handleValidate();
    const handlerChange = (id:any) => {
      if (id === "d9ba03cc722b47cd88ed97fde3ceeb3f") {
        handleChange({target:{value:pin_value_groupa4179Ref?.current?.agent_pin_textinput||""}});
      }
    };
    const handlerBlur = (id:any) => {
      if (id === "d9ba03cc722b47cd88ed97fde3ceeb3f") {
        handleBlur({target:{value:pin_value_groupa4179Ref?.current?.agent_pin_textinput||""}});
      }
    };
    eventBus.on("triggerElement|onChange", handlerChange);
    eventBus.on("triggerElement|onBlur", handlerBlur);
    return () => {
      eventBus.off("triggerElement|onChange", handlerChange);
      eventBus.off("triggerElement|onBlur", handlerBlur);
    };
  },[validateRefetch.value])
  if (agent_pin_textinputeeb3f?.isHidden) {
    return <></>
  }
  return (   
    <div  
      style={{gridColumn: `1 / 13`,gridRow: `25 / 42`, gap:``, height: `100%`, overflow: 'auto', display: 'flex', flexDirection: 'column'}} >
      <div style={{ flex: 1, minHeight: 0 }}>
      <TextInput
        require={isRequredData}
        className="font-bold"
        label={keyset("")}
        onChange= {handleChange}
        onBlur={handleBlur}
        itsHaveCurrency={false}
        type={dynamicStateandType.type}
        value={pin_value_groupa4179?.agent_pin_textinput||""}
         disabled= {agent_pin_textinputeeb3f?.isDisabled ? true : false}
        pin='brick-brick'     
        placeholder='type here....'      
        view='normal'
        contentAlign={"left"}
        headerPosition='top'
        headerText="Agent PIN "
      errorMessage={error}
        validationState={validate?.agentPortal_v1?.agent_pin_textinput ? "invalid" : undefined}
      />
      </div>
    </div> 
  )
}

export default TextInputagent_pin_textinput
