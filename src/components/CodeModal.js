import { Modal } from "antd";
import { useEffect, useState } from "react";
import scanApi from "../api/scan";
import { message } from "antd";
export default function CodeModal ({ open, onCancel, codeInfo }) {
    const [payInfo ,setPayInfo] = useState({});
    
    useEffect(() => {
        if (open && codeInfo) {
            console.log('codeInfo', codeInfo);
            const jsonOrder = JSON.parse(codeInfo.msg);
            const url = `data:image/jpeg;base64,${jsonOrder.toImgBase}`;
            const orderId = codeInfo.data.data.orderId;
            const obj = {
                title:codeInfo.originalObj.title,
                goodsName:codeInfo.originalObj.goodsName,
                agentOrderId:codeInfo.data.data.agentOrderId,
                orderNo:jsonOrder.orderNo,
                wordCount:codeInfo.data.data.wordCount,
                price:codeInfo.data.data.price,
                imgUrl:url
            };
            setPayInfo(obj);
            if(orderId){
                console.log('订单号',orderId);
                pollGetPayStatus(orderId);
            }
        }
    }, [open, codeInfo]);


    // setInterval(pollGetPayStatus, 1200);

    const pollGetPayStatus = async (orderId) => {
        if(!orderId){
            console.log('pollGetPayStatus订单号',orderId);
            message.warning('订单号错误');
            return
        }
        try {
            const response = await scanApi.startTurniCheck(orderId);
            if(response && response.code === 200){
                message.success('支付成功');
            }else{
                console.error('错误',response);
            }
        } catch (error) {
            console.error('error',error);
        }
    }

    return (
        <Modal
            open={open}
            onOk={onCancel}
            onCancel={onCancel}
            footer={[]}
            maskClosable={false}
        >
            <div>文章标题：{payInfo.title}</div>
            <div>类别系列：{payInfo.goodsName}</div>
            <div>论文编号：{payInfo.agentOrderId}</div>
            <div>订单编号：{payInfo.orderNo}</div>
            <div>字数：{payInfo.wordCount}</div>
            <div>支付金额：{payInfo.price}RMB</div>
            <div>
                {payInfo.imgUrl && <img alt="二维码" src={payInfo.imgUrl} />}
                提示：未完成支付前，请勿关闭此窗口
            </div>
        </Modal>
    );
}