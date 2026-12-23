// G1. Mạng bạn bè: giữ đồ thị vô hướng khi thêm/xoá cạnh, cuối cùng in danh sách kề.
// Ma trận kề n×n quá lớn khi n = 10^5 (10^10 ô); danh sách cạnh xoá chậm (phải tìm).
// Danh sách kề dạng set: thêm/xoá O(log), duyệt kề theo thứ tự tăng dần sẵn.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("BANBE.INP", "r")) {
        freopen("BANBE.INP", "r", stdin);
        freopen("BANBE.OUT", "w", stdout);
    }
    // @file-io-end
    int n, q;
    cin >> n >> q;
    vector<set<int>> adj(n + 1);
    while (q--) {
        int t, u, v;
        cin >> t >> u >> v;
        if (t == 1) {
            // cạnh vô hướng: ghi ở cả hai đầu
            adj[u].insert(v);                          // @them
            adj[v].insert(u);
        } else {
            adj[u].erase(v);                           // @xoa
            adj[v].erase(u);
        }
    }
    for (int u = 1; u <= n; u++) {
        cout << adj[u].size();                         // @in
        for (int v : adj[u]) cout << ' ' << v;
        cout << '\n';
    }
    return 0;
}
