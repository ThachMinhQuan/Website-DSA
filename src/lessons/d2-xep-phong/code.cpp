// D2. Xếp phòng ít nhất: sắp cuộc họp theo giờ bắt đầu; heap nhỏ nhất giữ giờ rảnh của các phòng đang dùng.
// Phòng rảnh sớm nhất đã rảnh trước giờ bắt đầu thì dùng lại, ngược lại mở phòng mới.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("XEPPHONG.INP", "r")) {
        freopen("XEPPHONG.INP", "r", stdin);
        freopen("XEPPHONG.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<pair<long long, long long>> m(n);  // {bắt đầu, kết thúc}
    for (auto& [s, e] : m) cin >> s >> e;
    sort(m.begin(), m.end());                                         // @sap-xep
    priority_queue<long long, vector<long long>, greater<long long>> freeAt;  // giờ rảnh của từng phòng
    for (auto& [s, e] : m) {
        if (!freeAt.empty() && freeAt.top() <= s) freeAt.pop();       // @dung-lai
        freeAt.push(e);                                               // @dat-phong
    }
    // mỗi phòng đã mở đều còn trong heap: số phòng = kích thước heap
    cout << freeAt.size() << '\n';                                    // @in-kq
    return 0;
}
