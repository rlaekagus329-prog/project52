from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
# 리액트(프론트엔드)가 백엔드에 안전하게 접근할 수 있도록 문을 열어주는 설정
CORS(app)

@app.route('/api/test', methods=['GET'])
def test_connection():
    return jsonify({
        "success": True,
        "message": "담현님의 ML 백엔드 서버가 완벽하게 준비되었습니다! 🚀"
    })

if __name__ == '__main__':
    # 5000번 포트에서 서버 실행
    app.run(port=5000, debug=True)