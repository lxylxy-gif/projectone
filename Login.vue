// ... existing code ...
if (response.data.code === "200") {
    const rawToken = response.data.token || (response.data.data && response.data.data.token);
    if (!rawToken) {
        console.error('Token获取失败:', response.data);
        throw new Error("未收到有效token");
    }
    const finalToken = `Bearer ${rawToken}`;
    // ... existing code ...
}
// ... existing code ...