// H5. Sắc màu: đếm số màu khác nhau trong cây con của từng đỉnh, bằng gộp nhỏ vào lớn.
// Mỗi đỉnh giữ tập màu của cây con mình. Xử lý con trước cha (thứ tự BFS ngược): đếm xong thì đổ tập vào tập của cha,
// luôn đổ tập NHỎ hơn vào tập LỚN hơn (đổi chỗ nếu cần). Mỗi màu bị chuyển thì tập chứa nó ít nhất gấp đôi,
// nên một màu chỉ bị chuyển tối đa log n lần: tổng O(n log² n) với set (O(n log n) lần chèn).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("SACMAU.INP", "r")) {
        freopen("SACMAU.INP", "r", stdin);
        freopen("SACMAU.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<set<int>> S(n + 1);
    for (int v = 1; v <= n; v++) {
        int c;
        cin >> c;
        S[v].insert(c);                                // @tao
    }
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> order = {1}, par(n + 1, 0);
    for (int i = 0; i < (int)order.size(); i++)
        for (int v : adj[order[i]])
            if (v != par[order[i]]) {
                par[v] = order[i];
                order.push_back(v);
            }
    vector<int> ans(n + 1);
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        ans[v] = S[v].size();                          // @dem
        if (v == 1) break;
        int p = par[v];
        if (S[v].size() > S[p].size()) swap(S[v], S[p]);  // @doi
        for (int c : S[v]) S[p].insert(c);             // @do
        S[v].clear();
    }
    for (int v = 1; v <= n; v++) cout << ans[v] << (v < n ? ' ' : '\n');  // @in
    return 0;
}
